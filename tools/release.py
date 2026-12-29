"""Check the distributable skill. --build also refreshes the chat file and assets."""
import argparse
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from jsonschema import Draft202012Validator
import yaml

ROOT = Path(__file__).resolve().parents[1]
NAME = "carbon-distillation"
CHAT = "Carbon-Distillation.txt"
BASE = ["agents/openai.yaml", "assets/logo.png", "LICENSE", "SKILL.md", "methods/README.md", "community/README.md",
        "references/state.md", "references/control.md", "references/lifecycle.md",
        "references/analytics.md", "references/checkpoint.schema.json",
        "references/checkpoint.example.json", "references/checkpoint.opd.json",
        "docs/index.html", "tools/board.py"]


def check(ok, message):
    if not ok:
        raise ValueError(message)


def read(root, name):
    return (root / name).read_text(encoding="utf-8")


def verify(root):
    _, front, body = read(root, "SKILL.md").split("---", 2)
    meta = yaml.safe_load(front)
    check(meta["name"] == NAME and meta["description"].strip(), "Bad skill metadata")
    ui = yaml.safe_load(read(root, "agents/openai.yaml"))["interface"]
    for key in ("icon_small", "icon_large"):
        icon = root / ui[key]
        check(icon.is_file() and icon.read_bytes().startswith(b"\x89PNG"), key)
    schema = json.loads(read(root, "references/checkpoint.schema.json"))
    Draft202012Validator.check_schema(schema)
    validator = Draft202012Validator(schema)
    sample = json.loads(read(root, "references/checkpoint.example.json"))
    validator.validate(sample)
    branch = json.loads(read(root, "references/checkpoint.opd.json"))
    validator.validate(branch)
    check(branch["kind"] == "frozen" and branch["step"] == len(branch["evidence"]["log"])
          and branch["cursor"]["help"] and branch["cursor"]["pending"], "Incomplete OPD branch")
    core = body.split("## 按需扩展", 1)[0]
    for cmd in ("sft", "align", "distill", "trace", "opd", "process", "rl", "analyze"):
        token = "/" + cmd
        check(token in core and token in meta["description"], "Missing command " + token)
        if cmd != "analyze":
            card = read(root, "methods/" + cmd + ".md")
            for field in (token, "适用条件", "活动做法", "观察证据", "退出条件"):
                check(field in card, f"{cmd} missing {field}")
        if (root / "README.md").exists():
            for guide in ("README.md", "README.en.md"):
                check(token in read(root, guide), f"{guide} missing {token}")
    validator.validate(json.loads(next(line for line in body.splitlines()
                                       if line.startswith('{"format"'))))
    for key in sample:
        bad = dict(sample)
        del bad[key]
        check(not validator.is_valid(bad), "Missing field accepted: " + key)
    for key, value in [("step", -1), ("step", True), ("version", 4), ("kind", "save"),
                       ("run", "../"), ("id", "R1\n"), ("parent", "/"), ("phase", "P8"),
                       ("status", "done"), ("extra", 1), ("data", {})]:
        check(not validator.is_valid({**sample, key: value}), "Invalid " + key)
    bad = deepcopy(sample)
    bad["cursor"]["stack"] = [42]
    check(not validator.is_valid(bad), "Invalid return stack")
    commands = set(re.findall(r"/[a-z]+", core.split("## Training Run")[0]))
    if (root / "README.md").exists():
        for guide in ("README.md", "README.en.md"):
            documented = set(re.findall(r"`(/[a-z]+)`", read(root, guide)))
            check(commands == documented, f"{guide}: command mismatch {commands ^ documented}")
    board_html = read(root, "docs/index.html")
    check('<script id="cd-embedded-data" type="application/json">null</script>' in board_html,
          "docs/index.html missing cd-embedded-data injection slot")
    if (root / "board").is_dir():
        import importlib.util
        spec = importlib.util.spec_from_file_location("cd_board_tool", root / "tools" / "board.py")
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        expected_html = mod.render_bundle(root / "board")
        check(board_html == expected_html, "Stale docs/index.html. Run python tools/board.py --build")
    for file in root.rglob("*.md"):
        for target in re.findall(r"\]\(([^)]+)\)", file.read_text(encoding="utf-8")):
            if target.startswith(("https://", "http://", "#")):
                continue
            path = (file.parent / target.split("#")[0]).resolve()
            check(path.is_relative_to(root) and path.is_file(), f"{file}: broken {target}")


def main(build):
    if build and (ROOT / "board").is_dir():
        import importlib.util
        spec = importlib.util.spec_from_file_location("cd_board_tool", ROOT / "tools" / "board.py")
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mod.build_bundle(ROOT / "docs" / "index.html", check_only=False)
    body = read(ROOT, "SKILL.md").split("---", 2)[2]
    portable, _ = body.split("## 按需扩展", 1)
    text = (portable.strip() + "\n").encode()
    if build:
        (ROOT / CHAT).write_bytes(text)
    check((ROOT / CHAT).read_bytes() == text, "Stale chat file. Run with --build")
    verify(ROOT)
    print("Source, links, checkpoint schema and chat copy verified")
    if not build:
        return
    out = ROOT / "dist"
    out.mkdir(exist_ok=True)
    archive = out / (NAME + ".zip")
    files = set(BASE)
    for link in re.findall(r"\]\(([^)]+\.md)\)", read(ROOT, "methods/README.md")):
        if re.fullmatch(r"[A-Za-z0-9_-]+\.md", link):
            files.add("methods/" + link)
    with ZipFile(archive, "w") as z:
        for path in sorted(files):
            item = ZipInfo(NAME + "/" + path)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, (ROOT / path).read_bytes(), compress_type=ZIP_DEFLATED)
    with TemporaryDirectory() as tmp, ZipFile(archive) as z:
        check(z.testzip() is None, "Corrupt archive")
        z.extractall(tmp)
        copy = Path(tmp).resolve() / NAME
        verify(copy)
        for path in files:
            check((copy / path).read_bytes() == (ROOT / path).read_bytes(), path)
    (out / CHAT).write_bytes(text)
    sums = "".join(f"{sha256(p.read_bytes()).hexdigest()}  {p.name}\n"
                   for p in [archive, out / CHAT])
    (out / "SHA256SUMS").write_bytes(sums.encode())
    print("Checked clean install and wrote assets to", out)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", action="store_true")
    main(parser.parse_args().build)

"""Tests for the single-file Carbon Distillation training board and demo fixtures."""
from __future__ import annotations

import json
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
BOARD_PY = ROOT / "tools" / "board.py"
OUT_HTML = ROOT / "docs" / "index.html"
SCHEMA_PATH = ROOT / "references" / "checkpoint.schema.json"
DEMO_JS = ROOT / "board" / "demo-data.js"


def _load_demo_sets() -> dict:
    """Extract localized official demo sets from board/demo-data.js using node."""
    try:
        proc = subprocess.run(
            [
                "node",
                "-e",
                (
                    "const fs=require('fs'),vm=require('vm');"
                    "const code=fs.readFileSync(process.argv[1],'utf8');"
                    "const sandbox={window:{}};"
                    "vm.runInNewContext(code,sandbox);"
                    "console.log(JSON.stringify(sandbox.window.CD_DEMO));"
                ),
                str(DEMO_JS),
            ],
            check=True,
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        return json.loads(proc.stdout)
    except (FileNotFoundError, subprocess.CalledProcessError):
        raise unittest.SkipTest("node not available to evaluate demo-data.js")


class TestBoardBundler(unittest.TestCase):
    def test_bundle_is_up_to_date_and_offline(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(BOARD_PY), "--check"],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        self.assertEqual(proc.returncode, 0, msg=proc.stderr + proc.stdout)
        html = OUT_HTML.read_text(encoding="utf-8")
        self.assertIn('<script id="cd-embedded-data" type="application/json">null</script>', html)
        self.assertIsNone(re.search(r'<script[^>]+src=["\']https?://', html, re.IGNORECASE))
        self.assertIsNone(
            re.search(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']https?://', html, re.IGNORECASE)
        )

    def test_demo_checkpoints_match_schema_v3(self) -> None:
        schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
        validator = Draft202012Validator(schema)
        demo_sets = _load_demo_sets()
        self.assertEqual(set(demo_sets.keys()), {"zh", "en"})
        total = 0
        for lang, bundles in demo_sets.items():
            self.assertEqual(set(bundles.keys()), {"coffee", "notices", "example"})
            for name, bundle in bundles.items():
                for cp in bundle["checkpoints"]:
                    total += 1
                    errors = list(validator.iter_errors(cp))
                    self.assertEqual(
                        errors,
                        [],
                        msg=f"Demo {lang}/{name}/{cp.get('id')} invalid: {[e.message for e in errors]}",
                    )
                    self.assertEqual(
                        cp["step"],
                        len(cp["evidence"]["log"]),
                        msg=f"Demo {lang}/{name}/{cp.get('id')} step/log mismatch",
                    )
        self.assertEqual(total, 16)
        # Ensure ZH official root checkpoints match references/ verbatim
        official_example = json.loads((ROOT / "references" / "checkpoint.example.json").read_text(encoding="utf-8"))
        official_opd = json.loads((ROOT / "references" / "checkpoint.opd.json").read_text(encoding="utf-8"))
        self.assertEqual(demo_sets["zh"]["example"]["checkpoints"][0], official_example)
        self.assertEqual(demo_sets["zh"]["notices"]["checkpoints"][0], official_opd)

    def test_inject_multi_file_and_directory(self) -> None:
        with TemporaryDirectory() as tmp:
            out_file = Path(tmp) / "multi.html"
            proc = subprocess.run(
                [
                    sys.executable,
                    str(BOARD_PY),
                    str(ROOT / "references" / "checkpoint.example.json"),
                    str(ROOT / "references" / "checkpoint.opd.json"),
                    "-o",
                    str(out_file),
                ],
                check=True,
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
            self.assertIn("2 checkpoint(s)", proc.stdout)
            html = out_file.read_text(encoding="utf-8")
            m = re.search(
                r'<script id="cd-embedded-data" type="application/json">(.*?)</script>',
                html,
                re.DOTALL,
            )
            self.assertIsNotNone(m)
            data = json.loads(m.group(1))
            self.assertEqual([c["id"] for c in data], ["R1-s2-c1", "R1-s1-c1"])

    def test_inject_escapes_script_breakout_and_stdin(self) -> None:
        cp = json.loads((ROOT / "references" / "checkpoint.example.json").read_text(encoding="utf-8"))
        cp["id"] = "R9-s2-c1"
        cp["config"]["goal"] = "Test </script><script>alert(1)</script> <!-- safe -->"
        with TemporaryDirectory() as tmp:
            out_file = Path(tmp) / "xss.html"
            proc = subprocess.run(
                [sys.executable, str(BOARD_PY), "--stdin", "-o", str(out_file)],
                input=json.dumps(cp, ensure_ascii=False),
                check=True,
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
            self.assertIn("1 checkpoint(s)", proc.stdout)
            html = out_file.read_text(encoding="utf-8")
            self.assertNotIn("Test </script><script>", html)
            m = re.search(
                r'<script id="cd-embedded-data" type="application/json">(.*?)</script>',
                html,
                re.DOTALL,
            )
            self.assertIsNotNone(m)
            roundtrip = json.loads(m.group(1).replace("<\\/", "</").replace("<\\!--", "<!--"))
            self.assertEqual(roundtrip[0]["config"]["goal"], cp["config"]["goal"])

    def test_evidence_parser_handles_negated_hints(self) -> None:
        schema_js = ROOT / "board" / "schema.js"
        try:
            proc = subprocess.run(
                [
                    "node",
                    "-e",
                    (
                        "const fs=require('fs'),vm=require('vm');"
                        "const sandbox={window:{}};"
                        "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),sandbox);"
                        "const p=sandbox.window.CD_SCHEMA.parseEvidenceEntry;"
                        "const cases=["
                        "['4 V2 独立 新饮品点单，无提示完成','independent'],"
                        "['4 V2 independent completed with no hints','independent'],"
                        "['2 T2 提示后 补上 light ice','assisted'],"
                        "['3 T2 独立尝试，后给提示修正','assisted'],"
                        "['1 T1 观察记录','unspecified']"
                        "];"
                        "const out=cases.map(([s,e])=>({s,e,got:p(s,0).assistance}));"
                        "console.log(JSON.stringify(out));"
                    ),
                    str(schema_js),
                ],
                check=True,
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
        except FileNotFoundError:
            raise unittest.SkipTest("node not available to evaluate schema.js")
        for row in json.loads(proc.stdout):
            self.assertEqual(row["got"], row["e"], msg=f"Failed on: {row['s']}")

    def test_inject_directory_skips_invalid_json(self) -> None:
        with TemporaryDirectory() as tmp:
            d = Path(tmp) / "ckpts"
            d.mkdir()
            valid_src = (ROOT / "references" / "checkpoint.example.json").read_text(encoding="utf-8")
            (d / "a.json").write_text(valid_src, encoding="utf-8")
            (d / "other.json").write_text('{"hello": "world"}', encoding="utf-8")
            (d / "dup.json").write_text('{"format":"carbon-distillation","format":"carbon-distillation"}', encoding="utf-8")
            out_file = Path(tmp) / "dir.html"
            proc = subprocess.run(
                [sys.executable, str(BOARD_PY), str(d), "-o", str(out_file)],
                check=True,
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
            self.assertIn("1 checkpoint(s)", proc.stdout)


if __name__ == "__main__":
    unittest.main()

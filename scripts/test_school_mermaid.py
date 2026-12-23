"""TDD test: verify all 9 Mermaid diagrams in public/school/data.json render valid SVGs via mermaid.min.js in Edge headless."""
import json
import os
import re
import subprocess
import tempfile
import uuid
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "public" / "school" / "data.json"
MERMAID_JS = ROOT / "public" / "school" / "vendor" / "mermaid.min.js"
EDGE_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"


def _extract_diagrams():
    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    items = []
    for doc in data.get("cases", []):
        matches = re.findall(r"```mermaid\r?\n([\s\S]*?)```", doc["content"])
        for idx, body in enumerate(matches, start=1):
            items.append((doc["name"], idx, body.strip()))
    return items


DIAGRAMS = _extract_diagrams()


@pytest.fixture(scope="module")
def mermaid_results():
    if not Path(EDGE_PATH).exists():
        pytest.skip("Microsoft Edge not found")

    cases_js = []
    for name, idx, body in DIAGRAMS:
        key = f"{name}#{idx}"
        cases_js.append(f"{json.dumps(key)}: {json.dumps(body)}")

    marker = f"MERMAID_RES_{uuid.uuid4().hex}"
    html = f"""<!doctype html>
<meta charset="utf-8">
<div id="stage"></div>
<script src="{MERMAID_JS.as_uri()}"></script>
<script>
(async function () {{
  mermaid.initialize({{ startOnLoad: false, securityLevel: "strict" }});
  var diagrams = {{ {", ".join(cases_js)} }};
  var out = {{}};
  for (var k in diagrams) {{
    try {{
      var res = await mermaid.render("m_" + Math.random().toString(36).slice(2), diagrams[k]);
      out[k] = {{ ok: !!(res && res.svg && res.svg.indexOf("<svg") >= 0), len: (res && res.svg ? res.svg.length : 0) }};
    }} catch (e) {{
      out[k] = {{ ok: false, error: String(e && e.message ? e.message : e) }};
    }}
  }}
  console.log({json.dumps(marker)} + JSON.stringify(out));
}})();
</script>"""

    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        html_file = tmp_path / "test.html"
        log_file = tmp_path / "edge.log"
        html_file.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                EDGE_PATH,
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                "--allow-file-access-from-files",
                f"--user-data-dir={tmp_path / 'profile'}",
                "--enable-logging",
                f"--log-file={log_file}",
                "--virtual-time-budget=8000",
                html_file.as_uri(),
            ],
            timeout=30,
            check=False,
        )
        log_text = log_file.read_text(encoding="utf-8", errors="replace") if log_file.exists() else ""
        m = re.search(re.escape(marker) + r"(\{.*\})", log_text)
        assert m, f"No output from Edge headless. Log snippet:\n{log_text[:1000]}"
        return json.loads(m.group(1))


def test_all_nine_case_study_diagrams_present():
    assert len(DIAGRAMS) == 9


@pytest.mark.parametrize("name,idx,body", DIAGRAMS, ids=[f"{n}#{i}" for n, i, _ in DIAGRAMS])
def test_mermaid_diagram_renders_valid_svg(mermaid_results, name, idx, body):
    res = mermaid_results[f"{name}#{idx}"]
    assert res["ok"], f"Mermaid failed on {name}#{idx}: {res}"

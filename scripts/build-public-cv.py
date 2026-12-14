#!/usr/bin/env python3
"""Build the website CV (no phone number, no pending grants) from the LaTeX source.

Usage: python3 scripts/build-public-cv.py "/path/to/CV - Jinho Choi"
The source folder is copied to a temporary directory and is never modified.
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent.parent / "public/cv/jinho-choi-cv.pdf"
WEBPAGE = "https://www.emorynlp.org/people/jinho-choi/"


def edit(path: Path, pattern: str, replacement: str) -> None:
    """Replace exactly one match, so a changed CV layout fails instead of leaking."""
    text, count = re.subn(pattern, lambda _: replacement, path.read_text(), flags=re.S)
    if count != 1:
        sys.exit(f"{path.name}: expected one match for {pattern!r}, found {count}")
    path.write_text(text)


if len(sys.argv) != 2:
    sys.exit(__doc__)

with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp) / "cv"
    shutil.copytree(sys.argv[1], work, ignore=shutil.ignore_patterns("*.pdf", "*.log", "*.aux"))
    edit(work / "main.tex", r"\$\\qquad\$Phone: \([0-9]{3}\) [0-9-]+", "")
    edit(work / "main.tex", r"http://www\.cs\.emory\.edu/~choi", WEBPAGE)
    edit(work / "tex/grants-awards.tex", r"\\section\{Pending Grants\}.*?(?=\\section\{Federal Grants\})", "")
    subprocess.run(
        ["latexmk", "-pdf", "-interaction=nonstopmode", "-halt-on-error", "main.tex"],
        cwd=work, check=True, stdout=subprocess.DEVNULL,
    )
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(work / "main.pdf", OUTPUT)

print(f"Wrote {OUTPUT}")

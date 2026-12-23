#!/usr/bin/env bash
#
# Build the kernel-lab RST source into a static HTML site, then place the
# generated pages next to the source so GitHub Pages can serve them directly
# (index.html at the directory root).
#
# One-time setup:
#   python3 -m venv .venv
#   . .venv/bin/activate
#   pip install -r requirements.txt
#
# Build:
#   . .venv/bin/activate && ./build.sh
#
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$(mktemp -d)"
trap 'rm -rf "$OUT"' EXIT

# srcdir = HERE (the RST sources), outdir = a temp dir.  We cannot build
# straight into HERE because Sphinx forbids source==output, so we generate
# elsewhere and copy the result back in a second step.
sphinx-build -b html "$HERE" "$OUT" -d "$OUT/.doctrees"

# Intermediate artefacts we do not want to ship.
rm -rf "$OUT/.doctrees" "$OUT/_sources"

# Merge the generated HTML / assets into the source directory.
cp -a "$OUT"/. "$HERE"/

echo "Done. Open $HERE/index.html"

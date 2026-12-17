#!/usr/bin/env bash
# Builds every resume in resume/*.tex and refreshes what the site uses:
#   public/resume/<name>.pdf     the clickable PDF (download)
#   public/resume/<image>.svg    vector page image shown in the viewer (sharp at any zoom)
#   src/data/resumes/<id>.json   link positions, so the image is clickable too
# resume/honours-resume.tex        -> id "general" (honours.resume.2026.pdf, resume.svg)
# resume/honours-resume-<id>.tex   -> id "<id>"    (honours-resume-<id>.pdf, resume-<id>.svg)
# Usage: scripts/build-resume.sh [id ...]   (no ids = build all)
# Needs: pdflatex (with the fontawesome5 package), pdftocairo (poppler), mutool.
# If fontawesome5 lives in a custom TeX tree, set TEXMFHOME to it before running.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cat > "$work/links.js" <<'JS'
var page = Document.openDocument(scriptArgs[0]).loadPage(0);
var b = page.getBounds();
var w = b[2] - b[0], h = b[3] - b[1];
var r4 = function (n) { return Math.round(n * 10000) / 100; };
var links = page.getLinks().map(function (l) {
  var r = l.getBounds();
  // Percentages of the page, so the overlay scales with the image.
  return { href: l.getURI(), left: r4(r[0] / w), top: r4(r[1] / h), width: r4((r[2] - r[0]) / w), height: r4((r[3] - r[1]) / h) };
});
print(JSON.stringify({ width: w, height: h, links: links }, null, 2));
JS

build() {
  local tex="$1" stem id pdf img
  stem="$(basename "$tex" .tex)"
  if [ "$stem" = "honours-resume" ]; then
    id="general"; pdf="honours.resume.2026.pdf"; img="resume.svg"
  else
    id="${stem#honours-resume-}"; pdf="$stem.pdf"; img="resume-$id.svg"
  fi
  if [ "$#" -gt 1 ] && [[ ! " ${*:2} " == *" $id "* ]]; then return; fi

  local dir="$work/$id"
  mkdir -p "$dir"
  cp "$tex" "$root"/resume/*.sty "$dir/"
  (
    cd "$dir"
    # The map line lets pdflatex find fontawesome5 fonts without a system-wide updmap.
    pdflatex -interaction=nonstopmode -halt-on-error \
      "\\pdfmapfile{+fontawesome5.map}\\input{$stem}" > build.log \
      || { tail -30 build.log; exit 1; }
    local pages
    pages="$(pdfinfo "$stem.pdf" | awk '/^Pages:/ {print $2}')"
    if [ "$pages" != "1" ]; then
      echo "$stem is $pages pages; it must fit on one page." >&2
      exit 1
    fi
    pdftocairo -svg "$stem.pdf" page.svg
    mutool run "$work/links.js" "$stem.pdf" > links.json
    # Content fingerprint: the site appends it to the image/PDF URLs so browsers never pair
    # a stale cached image with new link positions.
    local version
    version="$(cat page.svg "$stem.pdf" | sha1sum | cut -c1-10)"
    sed -i "1s/^{/{\n  \"version\": \"$version\",/" links.json
  )
  cp "$dir/$stem.pdf" "$root/public/resume/$pdf"
  cp "$dir/page.svg" "$root/public/resume/$img"
  cp "$dir/links.json" "$root/src/data/resumes/$id.json"
  echo "Built $id: 1 page, $(grep -c '"href"' "$dir/links.json") links -> public/resume/$pdf"
}

for tex in "$root"/resume/*.tex; do
  build "$tex" "$@"
done

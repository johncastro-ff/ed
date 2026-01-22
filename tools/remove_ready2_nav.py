from pathlib import Path
import re


def remove_div_block(text: str, start_marker: str) -> tuple[str, bool]:
    """Remove the div block beginning with start_marker by balancing <div> tags."""
    start = text.find(start_marker)
    if start == -1:
        return text, False

    div_tag = re.compile(r"</?div\b[^>]*>")
    depth = 0
    end = None

    for match in div_tag.finditer(text, start):
        if match.group().startswith("<div"):
            depth += 1
        else:
            depth -= 1

        if depth == 0:
            end = match.end()
            break

    if end is None:
        raise SystemExit(f"end not found for block starting with: {start_marker}")

    return text[:start] + text[end:], True


public_dir = Path(__file__).resolve().parent.parent / "public"
if not public_dir.exists():
    raise SystemExit("public directory not found")

targets = sorted(public_dir.glob("*.html"))

for html_path in targets:
    content = html_path.read_text(encoding="utf-8")

    content, removed_drawer = remove_div_block(content, '<div class="jsx-33c00965edd45ca8 lg:px-20! px-6">')
    content, removed_bar = remove_div_block(content, '<div class="jsx-33c00965edd45ca8 blur-mobile-nav-bar')

    html_path.write_text(content, encoding="utf-8")
    print(f"{html_path.name}: drawer_removed={removed_drawer}, blur_bar_removed={removed_bar}")

"""Extract 5 icon components from financial.svg.

Reads:  src/assets/svg/relation/financial.svg
Writes:
  src/pages/_animations/relation/FinancialDocumentParsingIcon.tsx
  src/pages/_animations/relation/FinancialAgenticSearchIcon.tsx
  src/pages/_animations/relation/FinancialKnowledgeCompilationIcon.tsx
  src/pages/_animations/relation/FinancialHybridSearchIcon.tsx
  src/pages/_animations/relation/FinancialAiAgentsIcon.tsx
  src/pages/_animations/relation/financialShared.tsx   (shared <defs> string)
"""
import xml.etree.ElementTree as ET
import os
import re
import sys
import json

SVG_NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG_NS)

SRC = "src/assets/svg/relation/financial.svg"
OUT_DIR = "src/pages/_animations/relation"

# Map of group id -> output component name.
# NOTE: DocumentParsingIcon and AiAgentsIcon are hand-maintained and excluded
# from regeneration (they have special named exports / structure that the
# script doesn't reproduce); any other component here will be OVERWRITTEN
# when the script runs.
ICON_GROUPS = {
    "Group 2087330324": "AgenticSearchIcon",        # Agentic search (top-right)
    "Group 2087330323": "KnowledgeCompilationIcon", # Knowledge compilation (bottom-left)
    "Group 2087330325": "HybridSearchIcon",         # Hybrid search (bottom-right)
}

# Semantic id for the top-level <g> of each extracted graphic.
# Replaces the original (often mojibake) id like "æ¨¡åæç´¢ 1" so the DOM
# has a stable, meaningful identifier.
GRAPHIC_IDS = {
    "AgenticSearchIcon": "agentic-search-graphic",
    "KnowledgeCompilationIcon": "knowledge-compilation-graphic",
    "HybridSearchIcon": "hybrid-search-graphic",
}

# Text label shown by <IconBox> beneath each icon.
TEXT_LABELS = {
    "AgenticSearchIcon": "Agentic search",
    "KnowledgeCompilationIcon": "Knowledge compilation",
    "HybridSearchIcon": "Hybrid search",
}

# Box (rounded rect) position and size for each icon, taken from the original
# <path id="Rectangle 240662557_*"> in financial.svg. Passed to <IconBox> so
# the box is rendered at the same place as the source SVG, which keeps the
# connector paths' endpoints aligned with the box edges.
BOX_INFO = {
    "AgenticSearchIcon": {"x": 405.173, "y": 0, "w": 72.8, "h": 72.8},
    "KnowledgeCompilationIcon": {"x": 67.6729, "y": 272, "w": 72.8, "h": 72.8},
    "HybridSearchIcon": {"x": 397.673, "y": 270, "w": 72.8, "h": 72.8},
}

# Defs to extract (ids we need to keep in the shared <defs>)
# clipPaths and mask and gradients used by the 5 icons
KEEP_DEFS = {
    # clipPaths
    "clip0_4279_25547", "clip1_4279_25547", "clip2_4279_25547", "clip3_4279_25547",
    # mask
    "mask0_4279_25547",
    # gradients - rectangles (paint5,7,9,11), aiagents glow (paint12), rag-logo (paint13,14,15)
    "paint5_linear_4279_25547", "paint7_linear_4279_25547",
    "paint9_linear_4279_25547", "paint11_linear_4279_25547",
    "paint12_linear_4279_25547",
    "paint13_linear_4279_25547", "paint14_linear_4279_25547", "paint15_linear_4279_25547",
    # center glow filter
    "filter4_f_4279_25547",
    # connector line gradients (kept for connectors in main component, referenced by <use>)
    "paint0_linear_4279_25547", "paint1_linear_4279_25547",
    "paint2_linear_4279_25547", "paint3_linear_4279_25547",
}


def strip_ns(tag):
    if tag.startswith("{"):
        return tag.split("}", 1)[1]
    return tag


def attr_str(elem):
    """Serialize an element's attributes as a string, skipping xmlns."""
    parts = []
    for k, v in elem.attrib.items():
        if k == "xmlns" or k.startswith("xmlns:"):
            continue
        # escape quotes in value
        v_escaped = v.replace('"', "&quot;")
        parts.append(f'{k}="{v_escaped}"')
    return " ".join(parts)


def serialize_children(elem, indent="  ", depth=1):
    """Recursively serialize children of an element to a string."""
    out = []
    pad = indent * depth
    for child in elem:
        tag = strip_ns(child.tag)
        attrs = attr_str(child)
        # Comment or special
        if child.text and child.text.strip():
            inner = child.text.strip()
            out.append(f"{pad}<{tag} {attrs}>{inner}</{tag}>")
        elif len(list(child)) > 0:
            out.append(f"{pad}<{tag} {attrs}>")
            out.append(serialize_children(child, indent, depth + 1))
            out.append(f"{pad}</{tag}>")
        else:
            out.append(f"{pad}<{tag} {attrs} />")
    return "\n".join(out)


def serialize_graphic_only(elem, indent="  ", depth=1):
    """Like serialize_children, but skips the text-label <g> (has a filter)
    and the background Rectangle <path> at the top level — those layers are
    rendered by <IconBox>, not the icon itself. Children of those skipped
    elements are also skipped.
    """
    out = []
    pad = indent * depth
    for child in elem:
        if is_text_label_or_bg(child):
            continue
        tag = strip_ns(child.tag)
        attrs = attr_str(child)
        if child.text and child.text.strip():
            inner = child.text.strip()
            out.append(f"{pad}<{tag} {attrs}>{inner}</{tag}>")
        elif len(list(child)) > 0:
            out.append(f"{pad}<{tag} {attrs}>")
            out.append(serialize_children(child, indent, depth + 1))
            out.append(f"{pad}</{tag}>")
        else:
            out.append(f"{pad}<{tag} {attrs} />")
    return "\n".join(out)


# --- SVG-to-JSX serialization ---

def svg_attr_to_jsx(name):
    """Convert an SVG attribute name to JSX camelCase (e.g. clip-path -> clipPath)."""
    if "-" not in name:
        return name
    parts = name.split("-")
    return parts[0] + "".join(p.capitalize() for p in parts[1:])


def svg_value_to_jsx_string(val):
    """Escape an SVG attribute value for a JSX double-quoted string literal."""
    return val.replace("\\", "\\\\").replace('"', '\\"')


def svg_to_jsx(elem, depth=0, indent="  ", clip_path_id=None, id_replacements=None):
    """Serialize an SVG element to a JSX string.

    - `clip_path_id`: original clipPath id used by the graphic. References to
      it via `clip-path="url(#...)"` become the template literal
      ``clipPath={`url(#${clipId})`}`` so the runtime `clipId` (useId) is used.
    - `id_replacements`: dict mapping old element id -> new id. The element's
      `id` attribute is rewritten (used to give the graphic a semantic id like
      `agentic-search-graphic`).
    """
    if id_replacements is None:
        id_replacements = {}

    tag = strip_ns(elem.tag)
    pad = indent * depth

    attrs_parts = []
    for k, v in elem.attrib.items():
        if k == "xmlns" or k.startswith("xmlns:"):
            continue
        if k == "id" and v in id_replacements:
            attrs_parts.append(f'id="{id_replacements[v]}"')
            continue
        if k == "clip-path" and clip_path_id and v == f"url(#{clip_path_id})":
            attrs_parts.append('clipPath={`url(#${clipId})`}')
            continue
        jsx_k = svg_attr_to_jsx(k)
        v_escaped = svg_value_to_jsx_string(v)
        attrs_parts.append(f'{jsx_k}="{v_escaped}"')

    attrs_str = " ".join(attrs_parts)

    children = list(elem)
    text = (elem.text or "").strip()
    if children:
        open_tag = f"{pad}<{tag} {attrs_str}>" if attrs_str else f"{pad}<{tag}>"
        lines = [open_tag]
        for c in children:
            lines.append(svg_to_jsx(c, depth + 1, indent, clip_path_id, id_replacements))
        lines.append(f"{pad}</{tag}>")
        return "\n".join(lines)
    elif text:
        return f'{pad}<{tag} {attrs_str}>{text}</{tag}>' if attrs_str else f'{pad}<{tag}>{text}</{tag}>'
    else:
        return f"{pad}<{tag} {attrs_str} />" if attrs_str else f"{pad}<{tag} />"


def find_clip_path_rect_attrs(defs_el, clip_id):
    """Find <clipPath id=clip_id> under <defs> and return its <rect> child's
    attributes serialized as a JSX attribute string (e.g.
    'x="..." y="..." width="..." height="..." rx="..." fill="white"')."""
    if defs_el is None:
        return None
    for d in defs_el:
        if d.attrib.get("id") == clip_id:
            for child in d:
                if strip_ns(child.tag) == "rect":
                    parts = []
                    for k, v in child.attrib.items():
                        if k == "xmlns" or k.startswith("xmlns:"):
                            continue
                        jsx_k = svg_attr_to_jsx(k)
                        v_escaped = svg_value_to_jsx_string(v)
                        parts.append(f'{jsx_k}="{v_escaped}"')
                    return " ".join(parts)
    return None


def serialize_element(elem, indent="  ", depth=0):
    """Serialize a single element (with children) to a string."""
    tag = strip_ns(elem.tag)
    attrs = attr_str(elem)
    pad = indent * depth
    children = list(elem)
    if len(children) > 0:
        inner = serialize_children(elem, indent, depth + 1)
        return f"{pad}<{tag} {attrs}>\n{inner}\n{pad}</{tag}>"
    text = (elem.text or "").strip()
    if text:
        return f"{pad}<{tag} {attrs}>{text}</{tag}>"
    return f"{pad}<{tag} {attrs} />"


def find_by_id(root, target_id):
    for elem in root.iter():
        if elem.attrib.get("id") == target_id:
            return elem
    return None


def is_text_label_or_bg(elem):
    """Identify the two non-graphic children of an icon group:
    the text-label <g> (has a drop-shadow filter) and the background
    <path> whose id starts with 'Rectangle' (the rounded box). These are
    rendered by <IconBox>, so the generated icon should skip them.
    """
    tag = strip_ns(elem.tag)
    if tag == "g" and "filter" in elem.attrib:
        return True
    if tag == "path":
        id_val = elem.attrib.get("id", "")
        if id_val.startswith("Rectangle"):
            return True
    return False


# Regex for a single SVG number (int, float, or scientific notation)
_NUM_RE = re.compile(r"-?\d+\.?\d*(?:[eE][-+]?\d+)?")


def _add_path_coords(d, xs, ys):
    """Parse a path 'd' attribute and append x/y samples to xs/ys.

    Handles M/L/T/C/S/Q (x,y pairs), H (x only), V (y only), A (rx,ry,...,x,y).
    Relative commands (lowercase) are treated as absolute here for a rough bbox;
    this slightly overestimates the box when the path mixes relative coords, but
    is good enough for choosing a translate origin.
    """
    # Split on command letters, keeping them as separators.
    parts = re.split(r"([A-Za-z])", d)
    i = 0
    while i < len(parts):
        if i + 1 < len(parts) and len(parts[i + 1]) == 1 and parts[i + 1].isalpha():
            cmd = parts[i + 1]
            args_str = parts[i + 2] if i + 2 < len(parts) else ""
            nums = [float(n) for n in _NUM_RE.findall(args_str)]
            if cmd in ("M", "L", "T", "C", "S", "Q"):
                for j in range(0, len(nums) - 1, 2):
                    xs.append(nums[j])
                    ys.append(nums[j + 1])
            elif cmd == "H":
                xs.extend(nums)
            elif cmd == "V":
                ys.extend(nums)
            elif cmd == "A":
                # rx ry x-rot large-arc sweep x y
                for j in range(0, len(nums), 7):
                    if j + 6 < len(nums):
                        xs.append(nums[j + 5])
                        ys.append(nums[j + 6])
            i += 3
        else:
            i += 1


def compute_bbox(elem):
    """Walk an element's children (skipping <defs>) and compute a rough
    bounding box by collecting numeric coordinates from graphic elements.

    Returns (minX, minY, maxX, maxY) or None if no coordinates found.
    """
    xs = []
    ys = []

    def _walk(parent, in_defs=False):
        for sub in parent:
            tag = strip_ns(sub.tag)
            if tag == "defs":
                _walk(sub, in_defs=True)
                continue
            if in_defs:
                _walk(sub, in_defs=True)
                continue

            # Skip the text-label <g> (filter) and background Rectangle <path>;
            # those are rendered by <IconBox>, not part of the graphic itself.
            if is_text_label_or_bg(sub):
                continue

            if tag == "rect":
                try:
                    x = float(sub.attrib.get("x", 0))
                    y = float(sub.attrib.get("y", 0))
                    w = float(sub.attrib.get("width", 0))
                    h = float(sub.attrib.get("height", 0))
                    xs.extend([x, x + w])
                    ys.extend([y, y + h])
                except ValueError:
                    pass
            elif tag == "circle":
                try:
                    cx = float(sub.attrib.get("cx", 0))
                    cy = float(sub.attrib.get("cy", 0))
                    r = float(sub.attrib.get("r", 0))
                    xs.extend([cx - r, cx + r])
                    ys.extend([cy - r, cy + r])
                except ValueError:
                    pass
            elif tag == "ellipse":
                try:
                    cx = float(sub.attrib.get("cx", 0))
                    cy = float(sub.attrib.get("cy", 0))
                    rx = float(sub.attrib.get("rx", 0))
                    ry = float(sub.attrib.get("ry", 0))
                    xs.extend([cx - rx, cx + rx])
                    ys.extend([cy - ry, cy + ry])
                except ValueError:
                    pass
            elif tag == "line":
                for k in ("x1", "x2"):
                    v = sub.attrib.get(k)
                    if v:
                        try:
                            xs.append(float(v))
                        except ValueError:
                            pass
                for k in ("y1", "y2"):
                    v = sub.attrib.get(k)
                    if v:
                        try:
                            ys.append(float(v))
                        except ValueError:
                            pass
            elif tag in ("polygon", "polyline"):
                nums = [float(n) for n in _NUM_RE.findall(sub.attrib.get("points", ""))]
                for j in range(0, len(nums) - 1, 2):
                    xs.append(nums[j])
                    ys.append(nums[j + 1])
            elif tag == "path":
                _add_path_coords(sub.attrib.get("d", ""), xs, ys)
            elif tag == "use":
                try:
                    xs.append(float(sub.attrib.get("x", 0)))
                    ys.append(float(sub.attrib.get("y", 0)))
                except ValueError:
                    pass

            _walk(sub, in_defs)

    _walk(elem)

    if not xs or not ys:
        return None
    return min(xs), min(ys), max(xs), max(ys)


def collect_referenced_ids(elem, acc):
    """Walk an element and collect all ids referenced via url(#...) / clip-path / mask / filter / fill / stroke.

    The text-label <g> (has a filter) and the background Rectangle <path> are
    skipped along with their subtrees, since those layers are rendered by
    <IconBox> and their referenced defs (drop-shadow filter, body gradient,
    header gradient) are not needed by the graphic itself.
    """
    def _walk(parent):
        for sub in parent:
            if is_text_label_or_bg(sub):
                continue
            for attr_name, attr_val in sub.attrib.items():
                if attr_name in ("xmlns",) or attr_name.startswith("xmlns:"):
                    continue
                for m in re.finditer(r"url\(#([^)]+)\)", attr_val):
                    ref_id = m.group(1)
                    if ref_id not in acc:
                        acc.add(ref_id)
                        # try to find it and recurse (referenced defs live in
                        # <defs>, so no text/bg skipping needed here).
                        ref_el = find_by_id(elem_root, ref_id)
                        if ref_el is not None:
                            _collect_attrs(ref_el, acc)
            _walk(sub)

    def _collect_attrs(el, acc):
        for sub in el.iter():
            for attr_name, attr_val in sub.attrib.items():
                if attr_name in ("xmlns",) or attr_name.startswith("xmlns:"):
                    continue
                for m in re.finditer(r"url\(#([^)]+)\)", attr_val):
                    ref_id = m.group(1)
                    if ref_id not in acc:
                        acc.add(ref_id)
                        ref_el = find_by_id(elem_root, ref_id)
                        if ref_el is not None:
                            _collect_attrs(ref_el, acc)

    _walk(elem)
    return acc


def main():
    global elem_root
    tree = ET.parse(SRC)
    elem_root = tree.getroot()

    os.makedirs(OUT_DIR, exist_ok=True)

    # ---- Extract each icon group ----
    icons = {}
    for group_id, comp_name in ICON_GROUPS.items():
        g = find_by_id(elem_root, group_id)
        if g is None:
            print(f"WARNING: group id '{group_id}' not found", file=sys.stderr)
            continue
        # collect referenced ids from this icon
        refs = collect_referenced_ids(g, set())
        icons[comp_name] = {"group": g, "refs": refs}
        print(f"{comp_name}: refs={sorted(refs)}")

    # Find the root <defs> element.
    defs_el = None
    for child in elem_root:
        if strip_ns(child.tag) == "defs":
            defs_el = child
            break

    # Filter defs to only those needed (union of all icons' refs + KEEP_DEFS).
    # We keep writing financialShared.tsx as a reference, but each component
    # also embeds only its own referenced defs inline, so it is self-contained.
    all_needed = set()
    for info in icons.values():
        all_needed.update(info["refs"])
    all_needed.update(KEEP_DEFS)

    kept_defs = []
    if defs_el is not None:
        for d in defs_el:
            did = d.attrib.get("id")
            if did in all_needed:
                kept_defs.append(d)

    # Serialize kept defs to a string
    defs_lines = []
    for d in kept_defs:
        defs_lines.append(serialize_element(d, indent="  ", depth=1))
    defs_string = "\n".join(defs_lines)

    # ---- Write shared defs file (reference artifact) ----
    shared_path = os.path.join(OUT_DIR, "financialShared.tsx")
    with open(shared_path, "w", encoding="utf-8") as f:
        f.write("// AUTO-GENERATED by extract_financial_icons.py\n")
        f.write("// Shared <defs> content extracted from relation/financial.svg\n")
        f.write("// Clip paths, gradients, mask, and the center glow filter.\n")
        f.write("// NOTE: Each icon component also embeds its own referenced defs inline,\n")
        f.write("// so this file is kept only as a reference and is not imported at runtime.\n\n")
        f.write("export const FINANCIAL_SHARED_DEFS = `\n")
        f.write(defs_string)
        f.write("\n`;\n")
    print(f"Wrote {shared_path} ({len(kept_defs)} def elements)")

    # Build a lookup: def id -> serialized string, so each component can inline
    # only the defs it actually references.
    def_str_by_id = {d.attrib.get("id"): serialize_element(d, indent="        ", depth=2)
                     for d in kept_defs}

    # ---- Write each icon component ----
    for comp_name, info in icons.items():
        g = info["group"]
        refs = info["refs"]

        # Find the graphic's top-level children (skip text-label <g> and
        # background Rectangle <path>, which <IconBox> renders separately).
        graphic_children = [c for c in g if not is_text_label_or_bg(c)]

        # Compute the bbox over the graphic only (skip text + Rectangle).
        bbox = compute_bbox(g)
        if bbox is not None:
            minX, minY, maxX, maxY = bbox
            width = maxX - minX
            height = maxY - minY
            bbox_const = (
                f"export const ICON_BBOX = {{ "
                f"x: {minX:.5g}, y: {minY:.5g}, "
                f"width: {width:.5g}, height: {height:.5g} "
                f"}};\n"
            )
        else:
            minX = minY = 0
            bbox_const = "export const ICON_BBOX = { x: 0, y: 0, width: 0, height: 0 };\n"

        # Identify the single clipPath id referenced by this graphic.
        clip_path_id = next((r for r in refs if r.startswith("clip")), None)
        rect_attrs = (find_clip_path_rect_attrs(defs_el, clip_path_id)
                      if clip_path_id else None)

        # Build id_replacements: replace the first graphic child's id with
        # the semantic GRAPHIC_IDS[comp_name].
        graphic_id = GRAPHIC_IDS.get(comp_name)
        id_replacements = {}
        if graphic_id:
            for child in graphic_children:
                old_id = child.attrib.get("id")
                if old_id:
                    id_replacements[old_id] = graphic_id
                    break

        # Serialize each graphic child to JSX (depth=4 -> 8-space indent,
        # aligned with <defs> inside the outer translate <g>).
        jsx_lines = []
        for child in graphic_children:
            jsx_lines.append(svg_to_jsx(child, depth=4, indent="  ",
                                        clip_path_id=clip_path_id,
                                        id_replacements=id_replacements))
        graphic_jsx = "\n".join(jsx_lines)

        out_path = os.path.join(OUT_DIR, f"{comp_name}.tsx")
        text_label = TEXT_LABELS.get(comp_name, "")
        box = BOX_INFO.get(comp_name)
        box_str = (f"{{ x: {box['x']}, y: {box['y']}, w: {box['w']}, h: {box['h']} }}"
                   if box else "")
        box_prop = f" box={{{box_str}}}" if box else ""
        with open(out_path, "w", encoding="utf-8") as f:
            f.write("import { useId } from \"react\";\n\n")
            f.write("import IconBox from \"@site/src/components/IconBox\";\n\n")
            f.write("// AUTO-GENERATED by extract_financial_icons.py\n")
            f.write(f"// Icon '{ICON_GROUPS_REVERSE[comp_name]}' extracted from relation/financial.svg\n")
            f.write("// Renders the central graphic inside <IconBox>. <IconBox> provides the\n")
            f.write("// rounded box + text label at the original SVG's box position, so the\n")
            f.write("// connector paths' endpoints align with the box edges.\n\n")
            f.write(bbox_const)
            f.write("\n")
            f.write("interface Props extends React.SVGAttributes<SVGGElement> {}\n\n")
            f.write(f"export default function {comp_name}({{ ...restProps }}: Props) {{\n")
            f.write("  const clipId = useId();\n")
            f.write("  return (\n")
            f.write(f"    <IconBox text=\"{text_label}\" iconSize={{ICON_BBOX}}{box_prop} {{...restProps}}>\n")
            f.write("      <g transform={`translate(${-ICON_BBOX.x} ${-ICON_BBOX.y})`}>\n")
            f.write("        <defs>\n")
            if rect_attrs:
                f.write("          <clipPath id={clipId}>\n")
                f.write(f"            <rect {rect_attrs} />\n")
                f.write("          </clipPath>\n")
            f.write("        </defs>\n")
            f.write(graphic_jsx)
            f.write("\n      </g>\n")
            f.write("    </IconBox>\n")
            f.write("  );\n")
            f.write("}\n")
        print(f"Wrote {out_path} (bbox={bbox})")


ICON_GROUPS_REVERSE = {v: k for k, v in ICON_GROUPS.items()}


if __name__ == "__main__":
    main()

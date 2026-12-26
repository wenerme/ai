#!/usr/bin/env python3
"""PPT Master - Slide geometry and native line styles

Check authored shape IDs, preset layout, endpoints and line styling in DrawingML.

Usage:
    python3 -m unittest tests.test_svg_slide_geometry

Examples:
    python3 -m unittest tests.test_svg_slide_geometry.GeometryTests

Dependencies:
    Local PPT Master scripts.
"""

from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

_SCRIPTS_DIR = Path(__file__).resolve().parents[1]
if str(_SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(_SCRIPTS_DIR))

from svg_quality.checker import SVGQualityChecker  # noqa: E402
from svg_slide import Grid, Rect, Slide  # noqa: E402
from svg_to_pptx.drawingml.connectors import _endpoint  # noqa: E402
from svg_to_pptx.drawingml.converter import convert_svg_to_slide_shapes  # noqa: E402


class GeometryTests(unittest.TestCase):
    def _export(self, slide: Slide) -> tuple[ET.Element, ET.Element]:
        with tempfile.TemporaryDirectory() as directory:
            project = Path(directory)
            page = slide.save(project / "svg_output" / "01.svg")
            result = SVGQualityChecker(quick_generate=True, canonical_authoring=True).check_file(str(page))
            self.assertEqual(result["errors"] + result["warnings"], [])
            xml, *_ = convert_svg_to_slide_shapes(page, resource_root=project, native_objects=True)
            return ET.parse(page).getroot(), ET.fromstring(xml)

    def test_basic_shapes_bind_to_native_connection_sites(self) -> None:
        s = Slide()
        g = s.group("flow")
        g.rect(60, 90, 120, 80, fill="#224488", id="start")
        g.rect(280, 90, 120, 80, rx=10, fill="#224488", id="hold")
        g.circle(540, 130, 40, fill="#224488", id="ready")
        g.ellipse(740, 130, 60, 40, fill="#224488", id="end")
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            g.circle(600, 90, 20, id="start")
        with self.assertRaisesRegex(ValueError, "Invalid"):
            g.rect(500, 90, 40, 80, id="two words")
        g.connector("straightConnector1", 180, 130, 100, 0, start_target=("start", 3), end_target="hold:1")
        g.connector("straightConnector1", 400, 130, 100, 0, start_target="hold:3", end_target="ready:2")
        s.connector("straightConnector1", 580, 130, 100, 0, start_target="ready:6", end_target=("end", 2))
        _, xml = self._export(s)
        ids = {n.get("name"): n.get("id") for n in xml.findall(".//{*}sp/{*}nvSpPr/{*}cNvPr")}
        wires = xml.findall(".//{*}cxnSp")
        endpoints = [("start", 3, "hold", 1), ("hold", 3, "ready", 2), ("ready", 6, "end", 2)]
        for wire, (src, a, dst, b) in zip(wires, endpoints, strict=True):
            self.assertEqual(wire.find(".//{*}stCxn").attrib, {"id": ids[src], "idx": str(a)})
            self.assertEqual(wire.find(".//{*}endCxn").attrib, {"id": ids[dst], "idx": str(b)})

    def test_named_sides_snap_across_preset_orders_and_export_native_indices(self) -> None:
        s = Slide()
        g = s.group("network")
        g.rect(60, 100, 120, 80, fill="#224488", id="a")
        g.preset("snip1Rect", 260, 100, 180, 80, fill="#224488", id="b")
        g.preset("roundRect", 540, 100, 100, 80, fill="#224488", id="c")
        g.preset("diamond", 730, 100, 120, 80, fill="#224488", id="d")
        g.ellipse(1000, 140, 80, 30, fill="#224488", id="e")
        g.preset("hexagon", 920, 300, 160, 60, fill="#224488", id="f")
        links = [
            ("a:right", "b:left", 3, 2, (180, 140), (260, 140)),
            ("b:right", "c:left", 0, 1, (440, 140), (540, 140)),
            ("c:right", "d:left", 3, 1, (640, 140), (730, 140)),
            ("d:right", "e:left", 3, 2, (850, 140), (920, 140)),
            ("e:bottom", "f:top", 4, 4, (1000, 170), (935, 300)),
        ]
        for start, end, *_ in links:
            g.connector("straightConnector1", 7, 8, 9, 10, start_target=start, end_target=end, marker_end="arrow")
        svg, xml = self._export(s)
        wires = svg.findall(".//*[@data-pptx-object='connector']")
        native = xml.findall(".//{*}cxnSp")
        for wire, obj, (start, end, a, b, p, q) in zip(wires, native, links, strict=True):
            with self.subTest(start=start, end=end):
                for side, point, index, tag in (("start", p, a, "stCxn"), ("end", q, b, "endCxn")):
                    x, y = _endpoint(wire, side, {})
                    self.assertAlmostEqual(x, point[0], delta=.01)
                    self.assertAlmostEqual(y, point[1], delta=.01)
                    self.assertEqual(wire.get(f"data-pptx-{side}-site"), str(index))
                    self.assertEqual(obj.find(f".//{{*}}{tag}").get("idx"), str(index))

    def test_rotated_sides_and_reverse_connector_keep_directed_endpoints(self) -> None:
        s = Slide()
        s.preset("snip1Rect", 500, 330, 160, 60, rotate=90, id="turn", fill="#445566")
        s.preset("triangle", 100, 80, 160, 60, id="peak", fill="#445566")
        s.connector("bentConnector3", 0, 0, 0, 0, start_target=("turn", "left"), end_target="peak:bottom",
                    adjust={"adj1": "40%"}, marker_end="arrow")
        svg, xml = self._export(s)
        wire = svg.find(".//*[@data-pptx-object='connector']")
        self.assertEqual(_endpoint(wire, "start", {}), (550, 360))
        # Three sites share the triangle's bottom edge. Choose the middle one.
        self.assertEqual(_endpoint(wire, "end", {}), (180, 140))
        self.assertEqual(xml.find(".//{*}stCxn").get("idx"), "1")
        self.assertEqual(xml.find(".//{*}endCxn").get("idx"), "3")
        self.assertEqual(xml.find(".//{*}cxnSp//{*}gd").get("fmla"), "val 40000")

    def test_single_side_keeps_free_endpoint_and_numeric_only_keeps_authored_frame(self) -> None:
        s = Slide()
        g = s.group("turn")
        g.ellipse(220, 180, 80, 30, rotate=30, id="oval", fill="#224488")
        g.connector("lineInv", 16, 60, 484, 80, start_target="oval:right")
        svg, xml = self._export(s)
        wire = svg.find(".//*[@data-pptx-object='connector']")
        self.assertAlmostEqual(_endpoint(wire, "start", {})[0], 289.28203, places=4)
        self.assertAlmostEqual(_endpoint(wire, "start", {})[1], 220, places=4)
        x, y = _endpoint(wire, "end", {})
        self.assertAlmostEqual(x, 500, places=5)
        self.assertAlmostEqual(y, 60, places=5)
        self.assertEqual(xml.find(".//{*}stCxn").get("idx"), "6")
        self.assertIsNone(xml.find(".//{*}endCxn"))
        s.connector("line", 10, 20, 50, 0, start_target="oval:6", end_target=("later", 1))
        numeric = ET.fromstring(s.render()).find(".//*[@data-pptx-prst='line']")
        self.assertEqual(numeric.get("data-pptx-frame"), "10 20 50 0")

    def test_forward_references_use_final_subgroup_rotations_and_bounds(self) -> None:
        s = Slide()
        g = s.group("flow")
        with g.subgroup("turn", rotate=90) as turn:
            turn.connector("straightConnector1", start_target="a:right", end_target="b:left")
            turn.preset("snip1Rect", 120, 120, 180, 60, id="a", fill="#224488")
        g.subgroup("other", rotate=90).rect(480, 120, 180, 60, id="b", fill="#224488")
        before = s.render()
        svg, xml = self._export(s)
        self.assertEqual(before, s.render())
        wire = svg.find(".//*[@data-pptx-object='connector']")
        parents = {id(child): parent for parent in svg.iter() for child in parent}
        for end, expected in (("start", (240, 150)), ("end", (540, 150))):
            x, y = _endpoint(wire, end, parents)
            self.assertAlmostEqual(x, expected[0])
            self.assertAlmostEqual(y, expected[1])
        self.assertEqual(xml.find(".//{*}stCxn").get("idx"), "3")
        self.assertEqual(xml.find(".//{*}endCxn").get("idx"), "2")

    def test_bad_direction_and_target_without_sites_explain_the_fix(self) -> None:
        for target, message in (("box:east", "top, right, bottom, left"),
                                ("flow:left", "no native connection sites"),
                                ("funnel:top", "no native connection sites"),
                                ("missing:top", "missing")):
            s = Slide()
            g = s.group("flow")
            g.rect(100, 120, 120, 80, id="box", fill="#224488")
            g.preset("funnel", 300, 120, 80, 80, id="funnel", fill="#224488")
            with self.subTest(target=target), self.assertRaisesRegex(ValueError, message):
                g.connector("straightConnector1", 10, 10, 50, 0, end_target=target)
                s.render()

    def test_adjusted_layout_is_read_only_and_drives_native_attachment(self) -> None:
        s = Slide()
        before = s.render()
        shape = ("chevron", 200, 200, 120, 80)
        layout = s.preset_layout(*shape, adjust=["adj=25%"], rotate=90)
        self.assertEqual(layout, s.preset_layout(*shape, adjust={"adj": 25000}, rotate=90))
        self.assertEqual(layout["text_rect"], Rect(220, 200, 80, 80))
        self.assertEqual(layout["text_corners"], [(300, 200), (300, 280), (220, 280), (220, 200)])
        self.assertEqual(layout["sites"][3], (260, 300))
        self.assertEqual(s.preset_layout("straightConnector1", 260, 300, 0, 160),
                         {"text_rect": None, "text_corners": None, "sites": []})
        self.assertEqual(before, s.render())
        self.assertIs(s.preset(*shape, rotate=90, adjustments={"adj": "25%"}, id="pointer", fill="#224488"), s)
        g = s.group("caption")
        frame = layout["text_rect"]
        g.text(frame.x, frame.y, frame.w, "Point", size=16)
        g.rect(210, 460, 100, 60, id="target", fill="#224488")
        x, y = layout["sites"][3]
        s.connector("straightConnector1", x, y, 0, 460 - y, start_target="pointer:3", end_target="target:0")
        _, xml = self._export(s)
        self.assertEqual(xml.find(".//{*}gd[@name='adj']").get("fmla"), "val 25000")
        self.assertEqual(xml.find(".//{*}spPr/{*}xfrm").get("rot"), "5400000")
        self.assertEqual(xml.find(".//{*}stCxn").get("idx"), "3")

    def test_named_presets_and_connectors_keep_open_line_ends(self) -> None:
        s = Slide()
        g = s.group("geometry")
        style = dict(stroke="#224488", stroke_width=3, marker_start="dot", marker_end="stealth",
                     marker_size="lg", dash="dashDot", cap="square", join="miter", miterlimit=1.123454999)
        self.assertIs(g.preset("arc", 60, 220, 140, 120, name="Arc & tip", **style), g)
        s.preset("arc", 250, 220, 140, 120, name="Orbit", **style)
        g.connector("bentConnector3", 460, 220, 120, 80, name="Bend", **style)
        s.connector("curvedConnector3", 650, 220, 120, 80, name="Curve", **style)
        _, xml = self._export(s)
        names = {n.get("name") for n in xml.findall(".//{*}cNvPr")}
        self.assertTrue({"Arc & tip", "Orbit", "Bend", "Curve"} <= names)
        lines = xml.findall(".//{*}spPr/{*}ln")
        self.assertEqual(len(lines), 4)
        for line in lines:
            self.assertEqual(line.get("cap"), "sq")
            self.assertEqual(line.find("{*}prstDash").get("val"), "dashDot")
            self.assertEqual(line.find("{*}miter").get("lim"), "112345")
            self.assertEqual(line.find("{*}headEnd").attrib, {"type": "oval", "w": "lg", "len": "lg"})
            self.assertEqual(line.find("{*}tailEnd").get("type"), "stealth")

    def test_pattern_strokes_on_native_presets_and_connectors(self) -> None:
        s = Slide()
        stroke = (s.pattern("smGrid", "#112233", "#DDDDDD"), 0.7)
        g = s.group("shapes")
        g.preset("rect", 40, 40, 130, 70, stroke=stroke, stroke_width=4)
        g.connector("straightConnector1", 190, 40, 130, 70, stroke=stroke, stroke_width=4)
        _, xml = self._export(s)
        for tag in ("sp", "cxnSp"):
            pattern = xml.find(f".//{{*}}{tag}/{{*}}spPr/{{*}}ln/{{*}}pattFill")
            self.assertEqual(pattern.get("prst"), "smGrid")
            self.assertEqual([n.get("val") for n in pattern.findall(".//{*}alpha")], ["70000", "70000"])

    def test_caps_joins_and_path_rotation(self) -> None:
        s = Slide()
        s.line(70, 400, 220, 400, cap="butt").rule(70, 430, 220, 430, cap="square")
        g = s.group("edges")
        g.line(70, 460, 220, 460, cap="round").rule(70, 490, 220, 490, cap="square")
        g.polygon([(320, 400), (400, 520), (480, 400)], stroke="#224488", join="miter", miterlimit=3.125)
        s.group("turn").path("M650 400 L750 400 L650 460", stroke="#224488", stroke_width=4,
                             rotate=90, join="miter", miterlimit=1.123454999)
        svg, xml = self._export(s)
        turn = svg.find("./{*}g[@id='turn']")
        self.assertEqual(turn.get("data-pptx-bounds"), "668 378 64 104")
        self.assertEqual(turn[0].get("transform"), "rotate(90 700 430)")
        lines = xml.findall(".//{*}spPr/{*}ln")
        self.assertEqual([n.get("cap") for n in lines[:4]], ["flat", "sq", "rnd", "sq"])
        self.assertEqual([n.find("{*}miter").get("lim") for n in lines[4:]], ["312500", "112345"])
        extent = xml.findall(".//{*}spPr/{*}xfrm/{*}ext")[-1]
        self.assertEqual(extent.attrib, {"cx": str(60 * 9525), "cy": str(100 * 9525)})

    def test_invalid_styles_and_layout(self) -> None:
        s = Slide()
        g = s.group("invalid")
        for fill in ("none", "#224488"):
            with self.assertRaisesRegex(ValueError, "Preset markers"):
                g.preset("rect", 10, 10, 30, 30, fill=fill, stroke="#224488", marker_end="arrow")
        with self.assertRaisesRegex(ValueError, "cap"):
            g.line(10, 10, 30, 30, cap="flat")
        with self.assertRaisesRegex(ValueError, "join"):
            g.polygon([(10, 10), (30, 10), (20, 30)], join="square")
        for value in (0.99, 21474.83648, float("inf"), float("nan"), True):
            with self.subTest(value=value), self.assertRaisesRegex(ValueError, "miterlimit"):
                g.path("M10 10 L50 30", stroke="#224488", miterlimit=value)
        for adjust in ({"bad": 1}, ["adj=20%", "adj=25%"], ["adj"], [False]):
            with self.subTest(adjust=adjust), self.assertRaises(ValueError):
                s.preset_layout("chevron", 10, 10, 30, 30, adjust=adjust)

    def test_open_layout_bleed_dividers_and_text_stack_emit_zero_cards(self) -> None:
        grid = Grid(1280, 720, margin_x=72, margin_y=56, cols=12, gutter=20)
        self.assertEqual(grid.page, Rect(0, 0, 1280, 720))
        right_panel = grid.col(8, 5, top=96, bottom=640)
        bled = right_panel.bleed(grid, ("top", "right", "bottom"))
        self.assertEqual(bled, Rect(right_panel.x, 0, 1280 - right_panel.x, 720))
        self.assertEqual(right_panel.bleed((0, 0, 1280, 720), "all"), Rect(0, 0, 1280, 720))
        self.assertEqual(right_panel.bleed(grid.page, "left, bottom"), Rect(0, 96, right_panel.right, 720 - 96))

        s = Slide(1280, 720, lang="zh-CN")
        self.assertEqual(s.canvas, Rect(0, 0, 1280, 720))
        cols = Rect(72, 160, 1136, 420).split_h(3, gap=32)
        with s.group("open-cols") as g:
            results = []
            for idx, col in enumerate(cols, 1):
                res = g.text_stack(
                    col,
                    [
                        (f"0{idx}", {"size": 36, "weight": "bold", "color": "#A63429"}),
                        ("开放栏标题", {"size": 24, "weight": "bold", "color": "#1E1C1A"}),
                        {"text": "使用共享分隔线与测量文字流排版，无需为每个段落绘制描边方框。", "size": 20, "color": "#333333"},
                    ],
                    gaps=[8, 12],
                    container=True,
                )
                results.append(res)
                self.assertEqual(len(res.tops), 3)
                self.assertEqual(len(res.bottoms), 3)
                self.assertAlmostEqual(res.bottom, res.bottoms[-1])
                self.assertAlmostEqual(res.bounds.x, col.x)
                self.assertAlmostEqual(res.bounds.w, col.w)
            max_bottom = max(r.bottom for r in results)
            self.assertIs(g.dividers(cols, stroke="#C9C6C0", width=0.8, bottom=max_bottom, inset=4), g)

        # Horizontal row dividers on Slide directly + centered/bottom text_stack alignment
        rows = Rect(72, 520, 1136, 130).split_v(2, gap=16)
        s.dividers(rows, axis="horizontal", stroke="#C9C6C0", width=0.8, inset=12)
        with s.group("row-copy") as g2:
            mid = g2.text_stack(rows[0], [("居中汇总条目", {"size": 20, "color": "#1E1C1A"})], align="center", valign="middle")
            bot = g2.text_stack(rows[1], [[("尾注 ", {"size": 18, "color": "#555555"}), ("对齐校验", {"size": 18, "weight": "bold", "color": "#1E1C1A"})]], valign="bottom")
            self.assertGreater(mid.tops[0], rows[0].y)
            self.assertAlmostEqual(bot.bottom, rows[1].bottom, places=4)

        svg, xml = self._export(s)
        # Only the slide background rect exists — zero card/box rects emitted
        rects = [el for el in svg.iter() if el.tag.endswith("}rect")]
        self.assertEqual(len(rects), 1)
        lines = [el for el in svg.iter() if el.tag.endswith("}line")]
        # 2 vertical column dividers + 1 horizontal row divider
        self.assertEqual(len(lines), 3)
        self.assertAlmostEqual(float(lines[0].get("x1")), (cols[0].right + cols[1].x) / 2, places=3)
        self.assertAlmostEqual(float(lines[0].get("y1")), 164.0, places=3)
        self.assertAlmostEqual(float(lines[0].get("y2")), max_bottom - 4.0, places=3)
        self.assertAlmostEqual(float(lines[2].get("y1")), (rows[0].bottom + rows[1].y) / 2, places=3)
        self.assertGreaterEqual(len(xml.findall(".//{*}sp")), 10)

    def test_open_layout_validation_errors(self) -> None:
        r = Rect(72, 100, 300, 200)
        with self.assertRaisesRegex(ValueError, "edge"):
            r.bleed((0, 0, 1280, 720), "diagonal")
        with self.assertRaisesRegex(ValueError, "at least one"):
            r.bleed((0, 0, 1280, 720), [])
        s = Slide()
        with self.assertRaisesRegex(ValueError, "at least two"):
            s.dividers([r])
        with self.assertRaisesRegex(ValueError, "axis"):
            s.dividers([r, Rect(400, 100, 300, 200)], axis="z")
        g = s.group("bad-stack")
        with self.assertRaisesRegex(ValueError, "at least one"):
            g.text_stack(r, [])
        with self.assertRaisesRegex(ValueError, "Expected 1 gaps"):
            g.text_stack(r, ["a", "b"], gaps=[4, 8])

    def test_text_stack_prevents_item_container_override_when_constrained(self) -> None:
        slide = Slide()
        group = slide.group("stack")
        box = Rect(100, 100, 400, 34)
        for item in (("Second", {"container": slide.canvas}), {"text": "Second", "container": slide.canvas}):
            with self.subTest(item=item):
                with self.assertRaisesRegex(ValueError, "container"):
                    group.text_stack(box, ["First", item], container=True)
                self.assertEqual(len(group._content), 0)
        result = group.text_stack(box, ["First", ("Second", {"container": slide.canvas})])
        self.assertGreater(result.bottom, box.bottom)

    def test_dividers_auto_staggered_columns_and_text_stack_hardening(self) -> None:
        # 1. Staggered columns separated horizontally (overlapping vertically) get a vertical divider at x=160.
        s = Slide()
        staggered = [Rect(50, 50, 100, 400), Rect(170, 250, 100, 200)]
        g = s.group("stagger")
        g.dividers(staggered, axis="auto")
        lines = [el for el in g._content if el.tag == "line"]
        self.assertEqual(len(lines), 1)
        x1, y1 = float(lines[0].get("x1")), float(lines[0].get("y1"))
        x2, y2 = float(lines[0].get("x2")), float(lines[0].get("y2"))
        self.assertAlmostEqual(x1, 160.0, places=3)
        self.assertAlmostEqual(x2, 160.0, places=3)
        self.assertLess(y1, y2)

        # Overlapping on both axes rejects axis='auto'.
        with self.assertRaisesRegex(ValueError, "overlap along both axes"):
            g.dividers([Rect(50, 50, 200, 200), Rect(150, 150, 200, 200)], axis="auto")

        # 2. text_stack normalizes style='normal' + italic=True identically in pre-measure & draw.
        s2 = Slide()
        g2 = s2.group("italic-parity")
        box = Rect(50, 50, 151, 150)
        res = g2.text_stack(
            box,
            [("This is a test", {"font": "Segoe UI", "size": 24, "style": "normal", "italic": True})],
            valign="bottom",
        )
        self.assertAlmostEqual(res.bottom, box.bottom, delta=1.5)

        # 3. text_stack rejects rotated items and item-level container=None when stack container=True.
        with self.assertRaisesRegex(ValueError, "rotated"):
            g2.text_stack(box, [("Rot", {"rotate": 90})])
        with self.assertRaisesRegex(ValueError, "container"):
            g2.text_stack(Rect(50, 50, 200, 30), ["ONE", ("TWO", {"container": None})], container=True)

        # 4. Atomic rollback: overflow on item 2 leaves zero partial <text> nodes in the group.
        g3 = s2.group("atomic")
        with self.assertRaises(ValueError):
            g3.text_stack(Rect(50, 50, 200, 34), [("First", {"size": 22}), ("Second", {"size": 22})], container=True)
        self.assertEqual(len(list(g3._content)), 0)

"""Manim diagram layers for the remix reels (Days 6 and 7). Each class renders one transparent square clip
(1080x1080, VP9 alpha) whose length matches its shot, so Remotion can lay it under the kinetic type."""
from manim import *
import json, math, random

config.pixel_width = 1080
config.pixel_height = 1080
config.frame_width = 9
config.frame_height = 9
config.frame_rate = 30
config.background_opacity = 0.0

FONT = "DejaVu Sans"
EMB = {"main": "#ff6b2c", "two": "#ffc24b", "ink": "#fff5ee", "soft": "#7d6455"}
BLU = {"main": "#6fd6ff", "two": "#ffb547", "ink": "#eaf6ff", "soft": "#4b6a8a"}


def shot_len(project, k):
    """seconds of shot k (0-based): from 8 frames before its line to 8 frames before the next line."""
    d = json.load(open(f"/home/claude/films/{project}/audio/timing.json"))
    seg = d["segments"]
    start = 0 if k == 0 else seg[k]["start"] - 8 / 30
    end = (seg[k + 1]["start"] - 8 / 30) if k + 1 < len(seg) else d["total_duration"]
    return end - start


def hold(scene, total, used):
    scene.wait(max(0.04, total - used))


def crowd(n, r_in, r_out, seed, color, rx=1.0, ry=0.62, radius=0.06):
    rnd = random.Random(seed)
    g = VGroup()
    for _ in range(n):
        a = rnd.uniform(0, 2 * math.pi)
        r = rnd.uniform(r_in, r_out)
        g.add(Dot([r * math.cos(a) * rx, r * math.sin(a) * ry, 0], radius=radius, color=color))
    return g


# ---------------- Day 6 ----------------
class M6_Arena(Scene):          # line 4: the man in the arena, moving through dust
    def construct(self):
        T = shot_len("d06_roosevelt", 3)
        arena = Ellipse(width=7.2, height=3.6, color=EMB["main"], stroke_width=7)
        man = Dot(radius=0.22, color=EMB["ink"])
        self.play(Create(arena), run_time=1.2)
        self.play(GrowFromCenter(man), run_time=0.4)
        trail = TracedPath(man.get_center, stroke_color=EMB["two"], stroke_width=4, dissipating_time=1.4)
        self.add(trail)
        path = VMobject().set_points_smoothly([ORIGIN, LEFT * 2.2 + UP * 0.8, RIGHT * 1.8 + DOWN * 0.9,
                                               LEFT * 0.6 + DOWN * 0.4, RIGHT * 2.4 + UP * 0.6, ORIGIN])
        dust = VGroup(*[Dot(radius=0.03, color=EMB["soft"]).move_to([random.Random(i).uniform(-3, 3), random.Random(i + 99).uniform(-1.4, 1.4), 0]) for i in range(40)])
        self.play(MoveAlongPath(man, path), FadeIn(dust, lag_ratio=0.05), run_time=T - 2.2)
        hold(self, T, T - 0.6)


class M6_Stands(Scene):         # line 5: the stands fill up, then fade out of the decision
    def construct(self):
        T = shot_len("d06_roosevelt", 4)
        arena = Ellipse(width=4.2, height=2.1, color=EMB["main"], stroke_width=6)
        man = Dot(radius=0.18, color=EMB["ink"])
        self.add(arena, man)
        stands = crowd(150, 2.6, 4.2, 7, EMB["soft"], radius=0.07)
        self.play(LaggedStart(*[FadeIn(d, scale=0.2) for d in stands], lag_ratio=0.008), run_time=1.6)
        self.play(stands.animate.set_opacity(0.18), arena.animate.set_stroke(width=9), run_time=1.0)
        hold(self, T, 2.6)


class M6_Growth(Scene):         # line 6: fail, rise, fail, rise higher
    def construct(self):
        T = shot_len("d06_roosevelt", 5)
        ax = Axes(x_range=[0, 9, 1], y_range=[0, 9, 1], x_length=7.4, y_length=6.4,
                  axis_config={"color": EMB["soft"], "include_ticks": False, "stroke_width": 3})
        pts = [(0, 0.6), (1, 2.2), (2, 1.0), (3, 3.2), (4, 1.9), (5, 4.6), (6, 3.4), (7, 6.2), (8, 5.2), (9, 8.4)]
        g = ax.plot_line_graph([p[0] for p in pts], [p[1] for p in pts], line_color=EMB["main"],
                               vertex_dot_radius=0.07, stroke_width=6)
        g["vertex_dots"].set_color(EMB["two"])
        self.play(Create(ax), run_time=0.8)
        self.play(Create(g), run_time=min(3.4, T - 1.5))
        hold(self, T, 0.8 + min(3.4, T - 1.5))


class M6_Choice(Scene):         # line 9: arena or stands
    def construct(self):
        T = shot_len("d06_roosevelt", 8)
        arena = VGroup(Ellipse(width=3.2, height=1.7, color=EMB["main"], stroke_width=7),
                       Dot(radius=0.16, color=EMB["ink"])).shift(LEFT * 2.1)
        stands = crowd(40, 0.6, 1.4, 5, EMB["soft"], radius=0.07).shift(RIGHT * 2.1)
        self.play(Create(arena[0]), GrowFromCenter(arena[1]), run_time=0.8)
        self.play(LaggedStart(*[FadeIn(d) for d in stands], lag_ratio=0.02), run_time=0.8)
        self.play(arena[0].animate.set_stroke(color=EMB["two"], width=10), run_time=0.5)
        hold(self, T, 2.1)


# ---------------- Day 7 ----------------
class M7_Clock(Scene):          # line 2: under two minutes
    def construct(self):
        T = shot_len("d07_twominute", 1)
        ring = Circle(radius=2.9, color=BLU["soft"], stroke_width=6)
        ticks = VGroup(*[Line(UP * 2.65, UP * (2.9 if i % 5 else 2.4), color=BLU["soft"], stroke_width=4).rotate(-i * TAU / 60, about_point=ORIGIN) for i in range(60)])
        self.play(Create(ring), LaggedStart(*[Create(t) for t in ticks], lag_ratio=0.01), run_time=1.0)
        arc = Arc(radius=2.9, start_angle=PI / 2, angle=0.001, color=BLU["two"], stroke_width=14)
        hand = Line(ORIGIN, UP * 2.5, color=BLU["two"], stroke_width=8)
        hub = Dot(radius=0.12, color=BLU["two"])
        self.add(arc, hand, hub)
        sweep = ValueTracker(0)
        arc.add_updater(lambda m: m.become(Arc(radius=2.9, start_angle=PI / 2, angle=-max(0.001, sweep.get_value()), color=BLU["two"], stroke_width=14)))
        hand.add_updater(lambda m: m.become(Line(ORIGIN, UP * 2.5, color=BLU["two"], stroke_width=8).rotate(-sweep.get_value(), about_point=ORIGIN)))
        self.play(sweep.animate.set_value(TAU * 2 / 60 * 6), run_time=T - 1.6, rate_func=smooth)   # a "2-minute" wedge
        hold(self, T, T - 0.6)


class M7_Shrink(Scene):         # line 6: shrink the habit
    def construct(self):
        T = shot_len("d07_twominute", 5)

        def box(w, h, txt, col, size):
            r = RoundedRectangle(corner_radius=0.25, width=w, height=h, color=col, stroke_width=6)
            return VGroup(r, Text(txt, font=FONT, font_size=size, color=col, weight=BOLD))
        a1 = box(7.6, 2.0, "READ EVERY NIGHT", BLU["soft"], 46).shift(UP * 2)
        a2 = box(3.2, 1.3, "1 PAGE", BLU["two"], 50).shift(UP * 2)
        b1 = box(7.6, 2.0, "RUN 5 KM", BLU["soft"], 46).shift(DOWN * 1.8)
        b2 = box(4.6, 1.3, "TIE YOUR SHOES", BLU["two"], 40).shift(DOWN * 1.8)
        half = T / 2
        self.play(FadeIn(a1, shift=UP * 0.3), run_time=0.6)
        self.wait(max(0.1, half - 1.6))
        self.play(ReplacementTransform(a1, a2), run_time=0.8)
        self.play(FadeIn(b1, shift=UP * 0.3), run_time=0.6)
        self.wait(max(0.1, half - 1.8))
        self.play(ReplacementTransform(b1, b2), run_time=0.8)
        hold(self, T, 0.6 + max(0.1, half - 1.6) + 0.8 + 0.6 + max(0.1, half - 1.8) + 0.8)


class M7_Steps(Scene):          # line 8: becoming the one who shows up — one block a day
    def construct(self):
        T = shot_len("d07_twominute", 7)
        blocks = VGroup()
        for i in range(8):
            for j in range(i + 1):
                s = Square(0.62, color=BLU["main"], fill_color=BLU["main"], fill_opacity=0.25 + 0.06 * j, stroke_width=3)
                s.move_to([-3.4 + i * 0.68 + 0.34, -3.0 + j * 0.68, 0])
                blocks.add(s)
        climber = Dot(radius=0.2, color=BLU["two"]).move_to(blocks[0].get_top() + UP * 0.25)
        self.play(LaggedStart(*[FadeIn(b, scale=0.6) for b in blocks], lag_ratio=0.03), run_time=min(2.6, T - 1.2))
        tops = [blocks[sum(range(i + 1)) + i].get_top() + UP * 0.25 for i in range(8)]
        self.add(climber)
        self.play(MoveAlongPath(climber, VMobject().set_points_as_corners(tops)), run_time=max(0.6, T - min(2.6, T - 1.2) - 0.3), rate_func=linear)
        hold(self, T, T - 0.2)


# ---------------- News 2026-12-14: Team Liquid reverse sweep ----------------
ARC = {"main": "#c6ff3d", "two": "#ff3d8b", "ink": "#f6f0ff", "soft": "#6a5a88"}
NP = "n20261214"


class N14_Twice(Scene):         # line 3: beaten twice, both 2-0 — two rows of lost games
    def construct(self):
        T = shot_len(NP, 2)
        rows = VGroup()
        for r in range(2):
            boxes = VGroup(*[RoundedRectangle(corner_radius=0.15, width=1.5, height=1.5, color=ARC["two"], stroke_width=6,
                                              fill_color=ARC["two"], fill_opacity=0.18) for _ in range(2)]).arrange(RIGHT, buff=0.5)
            xs = VGroup(*[VGroup(Line(b.get_corner(UL) * 0 + b.get_center() + UL * 0.45, b.get_center() + DR * 0.45, color=ARC["two"], stroke_width=9),
                                 Line(b.get_center() + UR * 0.45, b.get_center() + DL * 0.45, color=ARC["two"], stroke_width=9)) for b in boxes])
            rows.add(VGroup(boxes, xs))
        rows.arrange(DOWN, buff=0.9)
        used = 0
        for row in rows:
            self.play(LaggedStart(*[GrowFromCenter(b) for b in row[0]], lag_ratio=0.3), run_time=0.6)
            self.play(LaggedStart(*[Create(x) for x in row[1]], lag_ratio=0.3), run_time=0.5)
            used += 1.1
        hold(self, T, used)


class N14_Streak(Scene):        # line 4: twenty straight wins fill the grid
    def construct(self):
        T = shot_len(NP, 3)
        sq = VGroup(*[Square(1.05, color=ARC["two"], fill_color=ARC["two"], fill_opacity=0.85, stroke_width=3) for _ in range(20)])
        sq.arrange_in_grid(rows=4, cols=5, buff=0.3)
        frames = sq.copy().set_fill(opacity=0).set_stroke(color=ARC["soft"], width=3)
        self.add(frames)
        run = min(2.2, T - 1.0)
        self.play(LaggedStart(*[FadeIn(s, scale=0.4) for s in sq], lag_ratio=0.12), run_time=run)
        self.play(sq[-2:].animate.set_stroke(color=ARC["ink"], width=8), run_time=0.4)
        hold(self, T, run + 0.4)


class N14_Swing(Scene):         # line 7: the series swing -1, -2, -1, 0, +1 crossing the line
    def construct(self):
        T = shot_len(NP, 6)
        ax = Axes(x_range=[0, 5, 1], y_range=[-2.4, 1.6, 1], x_length=7.6, y_length=6.0,
                  axis_config={"color": ARC["soft"], "include_ticks": False, "stroke_width": 3})
        zero = DashedLine(ax.c2p(0, 0), ax.c2p(5, 0), color=ARC["ink"], stroke_width=3, dash_length=0.18)
        pts = [(0, 0), (1, -1), (2, -2), (3, -1), (4, 0), (5, 1)]
        down = VMobject(color=ARC["two"], stroke_width=9).set_points_as_corners([ax.c2p(*p) for p in pts[:3]])
        up = VMobject(color=ARC["main"], stroke_width=11).set_points_as_corners([ax.c2p(*p) for p in pts[2:]])
        dots = VGroup(*[Dot(ax.c2p(*p), radius=0.12, color=ARC["two"] if i <= 2 else ARC["main"]) for i, p in enumerate(pts)])
        self.play(Create(zero), FadeIn(ax), run_time=0.4)
        self.play(Create(down), FadeIn(dots[:3]), run_time=0.6)
        r = max(0.8, min(1.6, T - 1.6))
        self.play(Create(up), LaggedStart(*[GrowFromCenter(d) for d in dots[3:]], lag_ratio=0.4), run_time=r, rate_func=linear)
        self.play(dots[-1].animate.scale(2.2), run_time=0.3)
        hold(self, T, 1.3 + r)


# ---------------- News 2026-12-15: Duke's first national title after three lost finals ----------------
PIT = {"main": "#ffd23f", "two": "#ff5a4e", "ink": "#f3fff8", "soft": "#3f6b57"}
NP15 = "n20261215"


def line_frac(project, k, frac):
    """seconds into shot k at a fraction of its spoken line."""
    d = json.load(open(f"/home/claude/films/{project}/audio/timing.json"))
    seg = d["segments"]
    s0 = 0 if k == 0 else seg[k]["start"] - 8 / 30
    return seg[k]["start"] + (seg[k]["end"] - seg[k]["start"]) * frac - s0


class N15_Finals(Scene):        # line 2: three finals on a timeline, each crossed out; a fourth slot waits
    def construct(self):
        T = shot_len(NP15, 1)
        line = Line(LEFT * 4.0, RIGHT * 4.0, color=PIT["soft"], stroke_width=5)
        xs = [-3.3, -1.1, 1.1, 3.3]
        years = ["1992", "2011", "2015", "2026"]
        nodes = VGroup(*[Circle(radius=0.62, color=PIT["two"] if i < 3 else PIT["soft"], stroke_width=7,
                                fill_color=PIT["two"] if i < 3 else PIT["main"], fill_opacity=0.12 if i < 3 else 0.0).move_to([x, 0, 0])
                         for i, x in enumerate(xs)])
        labels = VGroup(*[Text(y, font=FONT, weight=BOLD, color=PIT["ink"] if i < 3 else PIT["soft"]).scale(0.62).move_to([x, -1.25, 0])
                          for i, (x, y) in enumerate(zip(xs, years))])
        crosses = VGroup(*[VGroup(Line([x - 0.36, 0.36, 0], [x + 0.36, -0.36, 0], color=PIT["two"], stroke_width=10),
                                  Line([x + 0.36, 0.36, 0], [x - 0.36, -0.36, 0], color=PIT["two"], stroke_width=10)) for x in xs[:3]])
        q = Text("?", font=FONT, weight=BOLD, color=PIT["main"]).scale(1.1).move_to([xs[3], 0, 0])
        self.play(Create(line), run_time=0.35)
        used = 0.35
        hits = [line_frac(NP15, 1, f) for f in (0.42, 0.66, 0.9)]
        for i, t in enumerate(hits):
            pre = max(0.0, t - 0.45 - used)
            if pre > 0:
                self.wait(pre); used += pre
            self.play(GrowFromCenter(nodes[i]), FadeIn(labels[i], shift=UP * 0.2), run_time=0.25)
            self.play(Create(crosses[i]), run_time=0.2)
            used += 0.45
        self.play(FadeIn(nodes[3]), FadeIn(labels[3]), FadeIn(q, scale=1.6), run_time=0.35)
        used += 0.35
        hold(self, T, used)


class N15_Clock(Scene):         # line 4: the match clock runs past 90 into two overtimes
    def construct(self):
        T = shot_len(NP15, 3)
        R = 3.3
        base = Circle(radius=R, color=PIT["soft"], stroke_width=10)
        ticks = VGroup(*[Line([0, R - 0.25, 0], [0, R + 0.25, 0], color=PIT["soft"], stroke_width=4).rotate(-a * DEGREES, about_point=ORIGIN)
                         for a in range(0, 360, 30)])
        self.add(base, ticks)
        def arc(a0, a1, col, w):
            return Arc(radius=R, start_angle=PI / 2 - a0 * TAU / 110, angle=-(a1 - a0) * TAU / 110, color=col, stroke_width=w)
        reg = arc(0, 90, PIT["ink"], 16)
        ot1 = arc(90, 100, PIT["main"], 22)
        ot2 = arc(100, 110, PIT["two"], 22)
        t1, t2 = line_frac(NP15, 3, 0.38), line_frac(NP15, 3, 0.78)
        r0 = max(0.5, t1 - 0.2)
        self.play(Create(reg), run_time=r0, rate_func=smooth)
        self.play(Create(ot1), run_time=0.45)
        w = max(0.0, t2 - (r0 + 0.45))
        if w: self.wait(w)
        self.play(Create(ot2), run_time=0.45)
        hold(self, T, r0 + 0.9 + w)


class N15_Goal(Scene):          # line 5: a shot from the left, into the far corner; the net bulges
    def construct(self):
        T = shot_len(NP15, 4)
        post = VGroup(Line([-3.2, 1.2, 0], [-3.2, 3.6, 0]), Line([-3.2, 3.6, 0], [3.2, 3.6, 0]), Line([3.2, 3.6, 0], [3.2, 1.2, 0]))
        post.set_stroke(PIT["ink"], 10)
        net = VGroup(*[Line([x, 1.2, 0], [x, 3.6, 0]) for x in np.arange(-2.6, 3.0, 0.6)],
                     *[Line([-3.2, y, 0], [3.2, y, 0]) for y in np.arange(1.6, 3.6, 0.4)]).set_stroke(PIT["soft"], 2.5)
        ground = Line([-4.2, 1.2, 0], [4.2, 1.2, 0], color=PIT["soft"], stroke_width=4)
        box = VGroup(Line([-2.4, 1.2, 0], [-2.4, -1.4, 0]), Line([-2.4, -1.4, 0], [2.4, -1.4, 0]), Line([2.4, -1.4, 0], [2.4, 1.2, 0])).set_stroke(PIT["soft"], 4)
        self.play(FadeIn(net), Create(post), Create(ground), Create(box), run_time=0.45)
        start = np.array([-2.9, -3.3, 0])
        ball = Dot(start, radius=0.24, color=PIT["main"])
        self.play(GrowFromCenter(ball), run_time=0.25)
        shoot = line_frac(NP15, 4, 0.58)
        w = max(0.0, shoot - 0.7)
        if w: self.wait(w)
        end = np.array([2.55, 3.0, 0])
        path = ArcBetweenPoints(start, end, angle=-PI / 5)
        trail = TracedPath(ball.get_center, stroke_color=PIT["main"], stroke_width=8, dissipating_time=0.6)
        self.add(trail)
        self.play(MoveAlongPath(ball, path), run_time=0.5, rate_func=rush_into)
        flash = Circle(radius=0.3, color=PIT["main"], stroke_width=10).move_to(end)
        self.play(net.animate.set_stroke(PIT["main"], 4), flash.animate.scale(5).set_stroke(opacity=0), run_time=0.4)
        hold(self, T, 0.7 + w + 0.9)


# ---------------- News 2026-12-16: Oregon State's first national title, an 85th-minute solo goal ----------------
NEO = {"main": "#3ef0d0", "two": "#ff4f8b", "ink": "#f2f0ff", "soft": "#4a4680"}
NP16 = "n20261216"


class N16_Bracket(Scene):       # line 4: semifinal vs the top seed decided on penalties, then the final slot
    def construct(self):
        T = shot_len(NP16, 3)
        def box(y, x, txt, col):
            r = RoundedRectangle(corner_radius=0.18, width=3.3, height=1.0, color=col, stroke_width=6).move_to([x, y, 0])
            t = Text(txt, font=FONT, weight=BOLD, color=col).scale(0.5).move_to(r)
            return VGroup(r, t)
        a = box(2.2, -2.2, "OREGON ST", NEO["ink"])
        b = box(-0.2, -2.2, "SMU  (No.1)", NEO["soft"])
        conn = VGroup(Line([-0.55, 2.2, 0], [0.3, 2.2, 0]), Line([-0.55, -0.2, 0], [0.3, -0.2, 0]),
                      Line([0.3, 2.2, 0], [0.3, -0.2, 0]), Line([0.3, 1.0, 0], [1.1, 1.0, 0])).set_stroke(NEO["soft"], 5)
        fin = box(1.0, 2.75, "FINAL", NEO["main"])
        pens = VGroup(*[Circle(radius=0.2, color=NEO["two"], stroke_width=5).move_to([-3.4 + i * 0.6, -2.2, 0]) for i in range(5)])
        ptxt = Text("PENALTIES", font=FONT, weight=BOLD, color=NEO["two"]).scale(0.55).move_to([1.6, -2.2, 0])
        self.play(FadeIn(a, shift=RIGHT * 0.3), FadeIn(b, shift=RIGHT * 0.3), run_time=0.35)
        t_pen = line_frac(NP16, 3, 0.7)
        w = max(0.0, t_pen - 0.35 - 0.5)
        if w: self.wait(w)
        self.play(LaggedStart(*[GrowFromCenter(p) for p in pens], lag_ratio=0.25), FadeIn(ptxt), run_time=0.5)
        self.play(pens.animate.set_fill(NEO["two"], opacity=0.8), b.animate.set_opacity(0.35), Create(conn), run_time=0.45)
        self.play(GrowFromCenter(fin), run_time=0.3)
        hold(self, T, 0.35 + w + 1.25)


class N16_Clock(Scene):         # line 5: the match clock runs to 85 of 90; the last five minutes glow
    def construct(self):
        T = shot_len(NP16, 4)
        R = 3.2
        base = Circle(radius=R, color=NEO["soft"], stroke_width=10)
        ticks = VGroup(*[Line([0, R - 0.25, 0], [0, R + 0.25, 0], color=NEO["soft"], stroke_width=4).rotate(-a * DEGREES, about_point=ORIGIN)
                         for a in range(0, 360, 60)])
        self.add(base, ticks)
        def arc(a0, a1, col, w):
            return Arc(radius=R, start_angle=PI / 2 - a0 * TAU / 90, angle=-(a1 - a0) * TAU / 90, color=col, stroke_width=w)
        run = arc(0, 85, NEO["ink"], 16)
        last = arc(85, 90, NEO["two"], 26)
        r0 = max(0.6, line_frac(NP16, 4, 0.6) - 0.1)
        self.play(Create(run), run_time=r0, rate_func=smooth)
        self.play(Create(last), run_time=0.3)
        self.play(last.animate.set_stroke(width=40), rate_func=there_and_back, run_time=0.5)
        hold(self, T, r0 + 0.8)


class N16_Run(Scene):           # line 6: a solo run past defender after defender, into the bottom corner
    def construct(self):
        T = shot_len(NP16, 5)
        S = NEO["soft"]
        goal = VGroup(Line([-1.4, 3.9, 0], [-1.4, 4.3, 0]), Line([-1.4, 4.3, 0], [1.4, 4.3, 0]), Line([1.4, 4.3, 0], [1.4, 3.9, 0])).set_stroke(NEO["ink"], 8)
        box = VGroup(Line([-2.6, 3.9, 0], [-2.6, 2.2, 0]), Line([-2.6, 2.2, 0], [2.6, 2.2, 0]), Line([2.6, 2.2, 0], [2.6, 3.9, 0])).set_stroke(S, 4)
        lines = VGroup(Line([-4.2, 3.9, 0], [4.2, 3.9, 0]), Line([-4.2, -3.6, 0], [4.2, -3.6, 0]),
                       Arc(radius=1.2, start_angle=0, angle=PI, arc_center=[0, -3.6, 0])).set_stroke(S, 4)
        self.play(Create(lines), Create(box), Create(goal), run_time=0.4)
        pts = [[0.2, -3.4, 0], [-1.3, -1.8, 0], [0.9, -0.4, 0], [-0.7, 1.0, 0], [0.5, 2.6, 0], [-1.05, 4.05, 0]]
        defs = [[-0.4, -2.3, 0], [0.3, -1.0, 0], [-0.1, 0.4, 0], [0.1, 1.9, 0]]
        xs = VGroup(*[VGroup(Line([x - 0.25, y - 0.25, 0], [x + 0.25, y + 0.25, 0]), Line([x - 0.25, y + 0.25, 0], [x + 0.25, y - 0.25, 0])).set_stroke(NEO["two"], 9)
                      for x, y, _ in defs])
        self.play(LaggedStart(*[GrowFromCenter(x) for x in xs], lag_ratio=0.2), run_time=0.4)
        ball = Dot(pts[0], radius=0.2, color=NEO["main"])
        self.play(GrowFromCenter(ball), run_time=0.2)
        t_run = line_frac(NP16, 5, 0.3)
        t_goal = line_frac(NP16, 5, 0.86)
        w = max(0.0, t_run - 1.0)
        if w: self.wait(w)
        path = VMobject().set_points_smoothly([np.array(p) for p in pts])
        trail = TracedPath(ball.get_center, stroke_color=NEO["main"], stroke_width=7)
        self.add(trail)
        dur = max(1.0, t_goal - (1.0 + w))
        self.play(MoveAlongPath(ball, path), run_time=dur, rate_func=linear)
        flash = Circle(radius=0.3, color=NEO["main"], stroke_width=10).move_to(pts[-1])
        self.play(flash.animate.scale(5).set_stroke(opacity=0), goal.animate.set_stroke(NEO["main"]), run_time=0.4)
        hold(self, T, 1.0 + w + dur + 0.4)


class N16_Five(Scene):          # line 9: a session of sixty blocks; the last five light up
    def construct(self):
        T = shot_len(NP16, 8)
        cells = VGroup(*[Square(side_length=0.62, stroke_width=3, color=NEO["soft"]) for _ in range(60)]).arrange_in_grid(6, 10, buff=0.13)
        cells.move_to(ORIGIN)
        self.play(LaggedStart(*[FadeIn(c) for c in cells], lag_ratio=0.01), run_time=0.5)
        self.play(*[c.animate.set_fill(NEO["soft"], opacity=0.5) for c in cells[:55]], run_time=0.35)
        t0 = line_frac(NP16, 8, 0.25)
        w = max(0.0, t0 - 0.85)
        if w: self.wait(w)
        self.play(LaggedStart(*[c.animate.set_fill(NEO["main"], opacity=0.95).set_stroke(NEO["main"], 5) for c in cells[55:]], lag_ratio=0.3), run_time=0.9)
        hold(self, T, 0.85 + w + 0.9)


# ---------------- News 17 Dec 2026 — Mamelodi Sundowns reach the Intercontinental Cup final ----------------
NP17 = "n17"
DSK = {"main": "#ffb21f", "two": "#59b8ff", "ink": "#fff3e6", "soft": "#a98a8f"}


def _n17_axis():
    ax = Line([-3.9, 0, 0], [3.9, 0, 0]).set_stroke(DSK["soft"], 5)
    xs = {"2010": -3.0, "2013": -0.9, "2026": 2.8}
    ticks = VGroup(*[Line([x, -0.18, 0], [x, 0.18, 0]).set_stroke(DSK["soft"], 5) for x in xs.values()])
    yrs = VGroup(*[Text(y, font=FONT, weight=BOLD, color=DSK["ink"]).scale(0.55).move_to([x, -0.75, 0]) for y, x in xs.items()])
    return ax, ticks, yrs, xs


def _n17_club(x, name, col, up=True):
    d = Dot([x, 0, 0], radius=0.26, color=col)
    t = Text(name, font=FONT, weight=BOLD, color=col).scale(0.6)
    t.move_to([x, 1.05 if up else -1.55, 0])
    if t.width > 3.6: t.scale_to_fit_width(3.6)
    if t.get_left()[0] < -4.1: t.shift(RIGHT * (-4.1 - t.get_left()[0]))
    return d, t


class N17_Timeline(Scene):      # line 2: only two African clubs had reached the final: 2010, 2013; a third slot waits
    def construct(self):
        T = shot_len(NP17, 1)
        ax, ticks, yrs, xs = _n17_axis()
        self.play(Create(ax), FadeIn(ticks), FadeIn(yrs), run_time=0.5)
        d1, t1 = _n17_club(xs["2010"], "TP MAZEMBE", DSK["ink"])
        d2, t2 = _n17_club(xs["2013"], "RAJA CASABLANCA", DSK["ink"])
        t2.move_to([xs["2013"], 1.85, 0])
        w = max(0.0, line_frac(NP17, 1, 0.45) - 0.5)
        if w: self.wait(w)
        self.play(GrowFromCenter(d1), FadeIn(t1, shift=UP * 0.2), run_time=0.35)
        self.play(GrowFromCenter(d2), FadeIn(t2, shift=UP * 0.2), run_time=0.35)
        slot = DashedVMobject(Circle(radius=0.3, color=DSK["two"], stroke_width=5), num_dashes=12).move_to([xs["2026"], 0, 0])
        q = Text("?", font=FONT, weight=BOLD, color=DSK["two"]).scale(0.6).move_to([xs["2026"], 1.05, 0])
        self.play(Create(slot), FadeIn(q), run_time=0.4)
        hold(self, T, 0.5 + w + 1.1)


class N17_Third(Scene):         # line 3: the third dot lands on 2026, with a ring pulse
    def construct(self):
        T = shot_len(NP17, 2)
        ax, ticks, yrs, xs = _n17_axis()
        d1, t1 = _n17_club(xs["2010"], "TP MAZEMBE", DSK["soft"])
        d2, t2 = _n17_club(xs["2013"], "RAJA CASABLANCA", DSK["soft"])
        t2.move_to([xs["2013"], 1.85, 0])
        slot = DashedVMobject(Circle(radius=0.3, color=DSK["two"], stroke_width=5), num_dashes=12).move_to([xs["2026"], 0, 0])
        self.add(ax, ticks, yrs, d1, t1, d2, t2, slot)
        d3, t3 = _n17_club(xs["2026"], "SUNDOWNS", DSK["main"])
        d3.scale(1.25)
        w = max(0.0, line_frac(NP17, 2, 0.55))
        self.wait(w)
        ring = Circle(radius=0.35, color=DSK["main"], stroke_width=6).move_to(d3)
        self.play(GrowFromCenter(d3), FadeOut(slot), FadeIn(t3, shift=UP * 0.2), run_time=0.35)
        self.play(ring.animate.scale(3.2).set_stroke(opacity=0), run_time=0.6)
        hold(self, T, w + 0.95)


class N17_Path(Scene):          # line 5: the path — Al Ahli beaten, Palmeiras on penalties, then the final
    def construct(self):
        T = shot_len(NP17, 4)
        def node(y, txt, col, sub=None):
            r = RoundedRectangle(corner_radius=0.2, width=7.4, height=1.1, color=col, stroke_width=6).move_to([0, y, 0])
            t = Text(txt, font=FONT, weight=BOLD, color=col).scale(0.6)
            t.move_to([-3.4 + t.width / 2, y, 0])
            g = VGroup(r, t)
            if sub:
                st = Text(sub, font=FONT, weight=BOLD, color=col).scale(0.5)
                g.add(st.move_to([3.4 - st.width / 2, y, 0]))
            return g
        a = node(2.6, "AL AHLI", DSK["soft"], "BEATEN")
        b = node(0.6, "PALMEIRAS", DSK["ink"])
        f = node(-1.4, "THE FINAL", DSK["main"])
        l1 = Line([0, 2.07, 0], [0, 1.13, 0]).set_stroke(DSK["soft"], 6)
        l2 = Line([0, 0.07, 0], [0, -0.87, 0]).set_stroke(DSK["main"], 6)
        self.add(a, l1)
        self.play(FadeIn(b, shift=DOWN * 0.2), run_time=0.35)
        pens = VGroup(*[Circle(radius=0.15, color=DSK["two"], stroke_width=5).move_to([i * 0.42, 0, 0]) for i in range(5)])
        pens.move_to([3.4 - pens.width / 2, 0.6, 0])
        w = max(0.0, line_frac(NP17, 4, 0.5) - 0.35)
        self.wait(w)
        self.play(LaggedStart(*[GrowFromCenter(p) for p in pens], lag_ratio=0.2), run_time=0.3)
        self.play(pens.animate.set_fill(DSK["two"], opacity=0.85), b.animate.set_color(DSK["two"]), run_time=0.25)
        self.play(Create(l2), GrowFromCenter(f), run_time=0.3)
        hold(self, T, 0.35 + w + 0.85)


class N17_Stage(Scene):         # line 9: a crowd stays at the bottom; one dot climbs the stairs onto the lit stage
    def construct(self):
        T = shot_len(NP17, 8)
        steps = VMobject().set_points_as_corners([[-3.6, -2.6, 0], [-2.4, -2.6, 0], [-2.4, -1.7, 0], [-1.2, -1.7, 0], [-1.2, -0.8, 0],
                                                  [0, -0.8, 0], [0, 0.1, 0], [1.2, 0.1, 0], [1.2, 1.0, 0], [3.8, 1.0, 0]]).set_stroke(DSK["soft"], 6)
        stage = Line([1.2, 1.0, 0], [3.8, 1.0, 0]).set_stroke(DSK["main"], 10)
        cone = Polygon([2.5, 3.9, 0], [1.3, 1.05, 0], [3.7, 1.05, 0], color=DSK["main"], stroke_width=0).set_fill(DSK["main"], opacity=0.16)
        rnd = random.Random(17)
        crowd_ = VGroup(*[Dot([rnd.uniform(-3.9, -2.6), rnd.uniform(-3.6, -2.85), 0], radius=0.09, color=DSK["soft"]) for _ in range(26)])
        me = Dot([-2.9, -2.4, 0], radius=0.17, color=DSK["two"])
        self.play(Create(steps), FadeIn(crowd_, lag_ratio=0.02), FadeIn(me), run_time=0.6)
        path = VMobject().set_points_as_corners([[-2.9, -2.4, 0], [-2.4, -2.4, 0], [-2.1, -1.5, 0], [-1.2, -1.5, 0], [-0.9, -0.6, 0],
                                                 [0, -0.6, 0], [0.3, 0.3, 0], [1.2, 0.3, 0], [1.5, 1.2, 0], [2.5, 1.2, 0]])
        climb = max(1.0, line_frac(NP17, 8, 0.45) - 0.6)
        self.play(MoveAlongPath(me, path), run_time=climb, rate_func=smooth)
        self.play(FadeIn(cone), Create(stage), me.animate.set_color(DSK["main"]).scale(1.3), run_time=0.4)
        hold(self, T, 0.6 + climb + 0.4)


# ---------------- News 18 Dec 2026 — Wright brothers' first flight, 123rd anniversary ----------------
# "Paper plane" palette (graphite · sunflower · cobalt). Numbers and diagrams only: no aircraft images.
N18 = {"main": "#ffe14d", "two": "#4da3ff", "ink": "#f6f3ea", "soft": "#5a6470"}
N18P = "n18_wright"


class N18_Gap(Scene):           # line 2: a 50-year bar from 1901 to 1951 draws; then 1903 lands just 2 years in
    def construct(self):
        T = shot_len(N18P, 1)
        axis = Line(LEFT * 3.6, RIGHT * 3.6, color=N18["soft"], stroke_width=6)
        x = lambda yr: -3.6 + 7.2 * (yr - 1901) / 50
        t0 = Text("1901", font=FONT, weight=BOLD, color=N18["ink"]).scale(0.62).next_to([x(1901), 0, 0], DOWN, buff=0.35)
        t1 = Text("1951", font=FONT, weight=BOLD, color=N18["soft"]).scale(0.62).next_to([x(1951), 0, 0], DOWN, buff=0.35)
        bar = Rectangle(width=7.2, height=0.5, stroke_width=0, fill_color=N18["soft"], fill_opacity=0.55).move_to([0, 0.75, 0])
        lab = Text("50 YEARS?", font=FONT, weight=BOLD, color=N18["ink"]).scale(0.75).next_to(bar, UP, buff=0.3)
        self.play(Create(axis), FadeIn(t0, shift=UP * 0.2), run_time=0.5)
        self.play(GrowFromEdge(bar, LEFT), FadeIn(t1), FadeIn(lab, shift=UP * 0.2), run_time=1.3)
        hit = Dot([x(1903), 0, 0], radius=0.2, color=N18["main"])
        ring = Circle(radius=0.2, color=N18["main"], stroke_width=6).move_to(hit)
        real = Rectangle(width=x(1903) - x(1901), height=0.5, stroke_width=0, fill_color=N18["main"], fill_opacity=1).align_to(bar, LEFT).move_to([(x(1901) + x(1903)) / 2, 0.75, 0])
        t3 = Text("1903", font=FONT, weight=BOLD, color=N18["main"]).scale(0.75).next_to(hit, DOWN, buff=0.95)
        self.play(GrowFromCenter(hit), FadeIn(real), FadeIn(t3, shift=UP * 0.2), run_time=0.45)
        self.play(ring.animate.scale(4).set_stroke(opacity=0), run_time=0.6)
        hold(self, T, 2.85)


class N18_Flight(Scene):        # line 4: a dot lifts off a runway and travels a 120-foot ruler while a clock runs to 12 s
    def construct(self):
        T = shot_len(N18P, 3)
        ground = Line(LEFT * 4, RIGHT * 4, color=N18["soft"], stroke_width=6).shift(DOWN * 1.6)
        ticks = VGroup(*[Line(UP * 0.12, DOWN * 0.12, color=N18["soft"], stroke_width=4).move_to([-3.5 + 7 * i / 6, -1.6, 0]) for i in range(7)])
        nums = VGroup(*[Text(str(20 * i), font=FONT, color=N18["soft"]).scale(0.42).next_to([-3.5 + 7 * i / 6, -1.6, 0], DOWN, buff=0.3) for i in range(7)])
        ft = Text("FEET", font=FONT, weight=BOLD, color=N18["soft"]).scale(0.42).next_to(nums, DOWN, buff=0.25)
        self.play(Create(ground), FadeIn(ticks, lag_ratio=0.1), FadeIn(nums, lag_ratio=0.1), FadeIn(ft), run_time=0.5)
        sec = ValueTracker(0)
        clock = always_redraw(lambda: Text(f"{sec.get_value():04.1f} s", font=FONT, weight=BOLD, color=N18["ink"]).scale(1.1).move_to([0, 2.6, 0]))
        self.add(clock)
        path = VMobject().set_points_smoothly([[-3.5, -1.45, 0], [-2.4, -0.7, 0], [-0.5, -0.25, 0], [1.6, -0.45, 0], [3.5, -1.45, 0]])
        dot = Dot([-3.5, -1.45, 0], radius=0.18, color=N18["main"])
        trail = TracedPath(dot.get_center, stroke_color=N18["main"], stroke_width=7)
        self.add(trail, dot)
        fly = max(0.8, T - 1.4)
        self.play(MoveAlongPath(dot, path), sec.animate.set_value(12), run_time=fly, rate_func=linear)
        mark = Text("120 FT", font=FONT, weight=BOLD, color=N18["main"]).scale(0.8).next_to([3.5, -1.45, 0], UP, buff=1.15).shift(LEFT * 0.7)
        self.play(FadeIn(mark, scale=1.4), run_time=0.3)
        hold(self, T, 0.8 + fly)


class N18_Longest(Scene):       # line 7: flight one's 120-ft bar, then the longest flight's 852-ft bar shoots past it
    def construct(self):
        T = shot_len(N18P, 6)
        L0 = -3.6
        scale = 7.2 / 852
        b1 = Rectangle(width=120 * scale, height=0.7, stroke_width=0, fill_color=N18["soft"], fill_opacity=1).move_to([L0 + 60 * scale, 0.9, 0])
        l1 = Text("FLIGHT 1 · 120 FT", font=FONT, weight=BOLD, color=N18["ink"]).scale(0.5).next_to(b1, UP, buff=0.22).align_to(b1, LEFT)
        b2 = Rectangle(width=7.2, height=0.7, stroke_width=0, fill_color=N18["main"], fill_opacity=1).move_to([L0 + 3.6, -0.9, 0])
        l2 = Text("LONGEST · 852 FT", font=FONT, weight=BOLD, color=N18["main"]).scale(0.5).next_to(b2, UP, buff=0.22).align_to(b2, LEFT)
        s2 = Text("59 SECONDS", font=FONT, weight=BOLD, color=N18["two"]).scale(0.62).next_to(b2, DOWN, buff=0.35).align_to(b2, RIGHT)
        self.play(GrowFromEdge(b1, LEFT), FadeIn(l1), run_time=0.5)
        self.play(GrowFromEdge(b2, LEFT), FadeIn(l2), run_time=max(0.8, T * 0.45), rate_func=rush_from)
        self.play(FadeIn(s2, shift=LEFT * 0.3), run_time=0.35)
        hold(self, T, 0.85 + max(0.8, T * 0.45))


# ---- News 19 Dec 2026: Lauren Macuga wins the St. Moritz super-G in her 4th World Cup race back from a torn ACL ----
N19P = "news20261219"
N19 = {"main": "#ff3d3d", "two": "#8fdcff", "ink": "#f4f6fa", "soft": "#5a6272"}


class N19_Out(Scene):           # line 4: a season of race blocks fills, then every block greys out under "MISSED"
    def construct(self):
        T = shot_len(N19P, 3)
        blocks = VGroup(*[RoundedRectangle(corner_radius=0.08, width=0.95, height=0.95, stroke_color=N19["two"], stroke_width=4,
                                           fill_color=N19["two"], fill_opacity=0.35) for _ in range(18)]).arrange_in_grid(rows=3, cols=6, buff=0.22).move_to([0, -0.2, 0])
        lab = Text("THE OLYMPIC SEASON", font=FONT, weight=BOLD, color=N19["ink"]).scale(0.55).next_to(blocks, UP, buff=0.45)
        self.play(FadeIn(lab, shift=UP * 0.2), LaggedStart(*[FadeIn(b, scale=0.6) for b in blocks], lag_ratio=0.06), run_time=0.8)
        self.play(*[b.animate.set_fill(N19["soft"], 0.25).set_stroke(N19["soft"]) for b in blocks], run_time=0.45)
        stamp = Text("MISSED", font=FONT, weight=BOLD, color=N19["main"]).scale(1.5)
        box = SurroundingRectangle(stamp, color=N19["main"], buff=0.18, stroke_width=8)
        st = VGroup(stamp, box).rotate(-0.18).move_to(blocks)
        self.play(FadeIn(st, scale=1.6), run_time=0.3)
        hold(self, T, 1.55)


class N19_Races(Scene):         # line 5: four race gates down a slope; 1-3 stay grey, gate 4 lights up red
    def construct(self):
        T = shot_len(N19P, 4)
        slope = Line([-3.8, 2.6, 0], [3.8, -2.6, 0], color=N19["soft"], stroke_width=6)
        self.play(Create(slope), run_time=0.5)
        pts = [slope.point_from_proportion(p) for p in (0.14, 0.38, 0.62, 0.86)]
        gates, nums = VGroup(), VGroup()
        for i, p in enumerate(pts):
            g = VGroup(Line(p, p + UP * 0.9, stroke_width=8, color=N19["soft"]), Triangle(color=N19["soft"], fill_opacity=1).scale(0.22).rotate(-PI / 2).move_to(p + UP * 0.78 + RIGHT * 0.2))
            gates.add(g)
            nums.add(Text(f"RACE {i + 1}", font=FONT, weight=BOLD, color=N19["soft"]).scale(0.42).next_to(p, DOWN + LEFT * 0.2, buff=0.35))
        step = max(0.35, (T - 2.2) / 4)
        for g, n in zip(gates[:3], nums[:3]):
            self.play(FadeIn(g, shift=DOWN * 0.2), FadeIn(n), run_time=step)
        g4, n4 = gates[3], nums[3]
        g4.set_color(N19["main"]); n4.set_color(N19["main"])
        self.play(FadeIn(g4, scale=1.5), FadeIn(n4.scale(1.5), shift=UP * 0.2), run_time=step)
        ring = Circle(radius=0.3, color=N19["main"], stroke_width=8).move_to(pts[3] + UP * 0.45)
        self.play(ring.animate.scale(4).set_stroke(opacity=0), run_time=0.6)
        hold(self, T, 1.1 + 4 * step)


class N19_Margin(Scene):        # line 6: two finish lines 0.35 s apart; the 1st-place mark lands first, a bracket shows the gap
    def construct(self):
        T = shot_len(N19P, 5)
        axis = Line(LEFT * 3.8, RIGHT * 3.8, color=N19["soft"], stroke_width=5).shift(DOWN * 0.3)
        ticks = VGroup(*[Line(UP * 0.12, DOWN * 0.12, color=N19["soft"], stroke_width=4).move_to([-3.4 + 6.8 * i / 7, -0.3, 0]) for i in range(8)])
        nums = VGroup(*[Text(f"{0.05 * i:.2f}", font=FONT, color=N19["soft"]).scale(0.36).next_to([-3.4 + 6.8 * i / 7, -0.3, 0], DOWN, buff=0.28) for i in range(8)])
        sec = Text("SECONDS BEHIND THE WINNER", font=FONT, weight=BOLD, color=N19["soft"]).scale(0.36).next_to(nums, DOWN, buff=0.3)
        self.play(Create(axis), FadeIn(ticks, lag_ratio=0.1), FadeIn(nums, lag_ratio=0.1), FadeIn(sec), run_time=0.5)
        x0, x1 = -3.4, -3.4 + 6.8 * 7 / 7
        m1 = Line([x0, -0.3, 0], [x0, 1.6, 0], color=N19["main"], stroke_width=12)
        t1 = Text("1ST", font=FONT, weight=BOLD, color=N19["main"]).scale(0.8).next_to(m1, UP, buff=0.2)
        self.play(Create(m1), FadeIn(t1, shift=DOWN * 0.2), run_time=0.4)
        m2 = Line([x1, -0.3, 0], [x1, 1.6, 0], color=N19["two"], stroke_width=8)
        t2 = Text("2ND", font=FONT, weight=BOLD, color=N19["two"]).scale(0.8).next_to(m2, UP, buff=0.2)
        self.play(Create(m2), FadeIn(t2, shift=DOWN * 0.2), run_time=0.4)
        br = BraceBetweenPoints([x0, 2.4, 0], [x1, 2.4, 0], direction=UP, color=N19["ink"])
        gap = Text("0.35 s", font=FONT, weight=BOLD, color=N19["ink"]).scale(1.1).next_to(br, UP, buff=0.25)
        self.play(GrowFromCenter(br), FadeIn(gap, scale=1.4), run_time=0.45)
        hold(self, T, 1.75)

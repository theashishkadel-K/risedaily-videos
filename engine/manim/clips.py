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

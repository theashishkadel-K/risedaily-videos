"""Manim diagram layers for the Days 13-19 remix reels (week of 21-27 Dec 2026). Each class renders one
transparent square clip (1080x1080, VP9 alpha) exactly as long as its shot, read from the project's timing."""
from manim import *
import json, math, random

config.pixel_width = 1080
config.pixel_height = 1080
config.frame_width = 9
config.frame_height = 9
config.frame_rate = 30
config.background_opacity = 0.0

FONT = "DejaVu Sans"
PENCIL = {"main": "#e8641e", "ink": "#2b2b2b", "soft": "#8a8780"}
CHALK = {"main": "#f6e27a", "two": "#f59ac0", "ink": "#f4f1e8", "soft": "#9fb3aa"}
BLUE = {"main": "#6fd6ff", "two": "#ffb547", "ink": "#eaf6ff", "soft": "#4b6a8a"}
NEON = {"main": "#ff3fb4", "two": "#33e6ff", "ink": "#f6eaff", "soft": "#5d4a86"}
STUDIO = {"main": "#ff6f61", "ink": "#141414", "soft": "#b9b4ad"}
WALL = {"main": "#d62828", "ink": "#1d1d24", "soft": "#8c826f", "pin": "#f2c14e"}
GOLD = {"main": "#d9ad4b", "ink": "#f5f1e6", "soft": "#6c6458"}


def shot_len(project, k):
    d = json.load(open(f"/home/claude/films/{project}/audio/timing.json"))
    seg = d["segments"]
    start = 0 if k == 0 else seg[k]["start"] - 8 / 30
    end = (seg[k + 1]["start"] - 8 / 30) if k + 1 < len(seg) else d["total_duration"]
    return end - start


def hold(scene, total, used):
    scene.wait(max(0.04, total - used))


def T(txt, size, col, bold=True):
    return Text(txt, font=FONT, font_size=size, color=col, weight=BOLD if bold else NORMAL)


# ---------------- Day 13 · Dalai Lama · pencil ----------------
class M13_Roads(Scene):          # two roads become one
    def construct(self):
        L = shot_len("d13_dalailama", 4)
        a = CubicBezier([-3.6, -3.4, 0], [-3.4, -0.6, 0], [-0.4, 0.2, 0], [0, 1.2, 0], color=PENCIL["ink"], stroke_width=9)
        b = CubicBezier([3.6, -3.4, 0], [3.4, -0.6, 0], [0.4, 0.2, 0], [0, 1.2, 0], color=PENCIL["ink"], stroke_width=9)
        one = Line([0, 1.2, 0], [0, 3.6, 0], color=PENCIL["main"], stroke_width=14)
        la, lb = T("YOU", 40, PENCIL["soft"]).move_to([-3.2, -3.9, 0]), T("THEM", 40, PENCIL["soft"]).move_to([3.2, -3.9, 0])
        self.play(Create(a), Create(b), FadeIn(la), FadeIn(lb), run_time=0.9)
        self.play(Create(one), run_time=0.5)
        dot1, dot2 = Dot(a.get_start(), radius=0.16, color=PENCIL["main"]), Dot(b.get_start(), radius=0.16, color=PENCIL["main"])
        self.play(MoveAlongPath(dot1, a), MoveAlongPath(dot2, b), run_time=min(1.4, L - 1.6))
        hold(self, L, 1.4 + min(1.4, L - 1.6))


class M13_Reps(Scene):           # a skill grows with reps
    def construct(self):
        L = shot_len("d13_dalailama", 5)
        base = Line([-3.8, -3, 0], [3.8, -3, 0], color=PENCIL["soft"], stroke_width=4)
        self.play(Create(base), run_time=0.3)
        bars = VGroup()
        for i in range(7):
            h = 0.5 + i * 0.75
            r = Rectangle(width=0.78, height=h, color=PENCIL["ink"], stroke_width=5, fill_color=PENCIL["main"], fill_opacity=0.15 + 0.12 * i)
            r.move_to([-3.3 + i * 1.1, -3 + h / 2, 0])
            bars.add(r)
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.25), run_time=min(2.0, L - 0.8))
        hold(self, L, 0.3 + min(2.0, L - 0.8))


class M13_Ripple(Scene):         # one kind act ripples outward
    def construct(self):
        L = shot_len("d13_dalailama", 6)
        rnd = random.Random(4)
        people = VGroup(*[Dot([r * math.cos(a), r * math.sin(a), 0], radius=0.12, color=PENCIL["soft"])
                          for r, a in [(rnd.uniform(1.4, 3.8), rnd.uniform(0, TAU)) for _ in range(26)]])
        me = Dot(radius=0.24, color=PENCIL["main"])
        self.play(FadeIn(people, lag_ratio=0.02), GrowFromCenter(me), run_time=0.6)
        rings = [Circle(radius=0.3, color=PENCIL["main"], stroke_width=6) for _ in range(3)]
        used = 0.6
        for i, rg in enumerate(rings):
            self.add(rg)
            self.play(rg.animate.scale(14).set_stroke(opacity=0), people.animate.set_color(PENCIL["main"]) if i == 2 else Wait(), run_time=0.9)
            used += 0.9
        hold(self, L, used)


# ---------------- Day 14 · Failure is data · chalk ----------------
class M14_Learn(Scene):          # learning from success vs failure feedback (qualitative)
    def construct(self):
        L = shot_len("d14_failure", 2)
        base = Line([-3.6, -2.6, 0], [3.6, -2.6, 0], color=CHALK["ink"], stroke_width=5)
        s = Rectangle(width=2.0, height=4.6, color=CHALK["main"], stroke_width=6, fill_color=CHALK["main"], fill_opacity=0.25).move_to([-1.8, -0.3, 0])
        f = Rectangle(width=2.0, height=2.0, color=CHALK["two"], stroke_width=6, fill_color=CHALK["two"], fill_opacity=0.25).move_to([1.8, -1.6, 0])
        ls, lf = T("SUCCESS", 40, CHALK["main"]).next_to(base, DOWN, 0.3).shift(LEFT * 1.8), T("FAILURE", 40, CHALK["two"]).next_to(base, DOWN, 0.3).shift(RIGHT * 1.8)
        lab = T("what people learned", 34, CHALK["soft"], bold=False).move_to([0, 3.4, 0])
        self.play(Create(base), FadeIn(lab), run_time=0.4)
        self.play(GrowFromEdge(s, DOWN), FadeIn(ls), run_time=0.7)
        self.play(GrowFromEdge(f, DOWN), FadeIn(lf), run_time=0.7)
        q = T("?", 120, CHALK["two"]).next_to(f, UP, 0.3)
        self.play(Write(q), run_time=0.4)
        hold(self, L, 2.2)


class M14_Loop(Scene):           # the lab-result loop
    def construct(self):
        L = shot_len("d14_failure", 6)
        labels = ["WHAT?", "WHY?", "NEXT?"]
        pos = [UP * 2.4, DOWN * 1.5 + RIGHT * 2.6, DOWN * 1.5 + LEFT * 2.6]
        nodes = VGroup(*[VGroup(Circle(radius=1.05, color=CHALK["main"] if i < 2 else CHALK["two"], stroke_width=7), T(t, 36, CHALK["ink"])).move_to(p) for i, (t, p) in enumerate(zip(labels, pos))])
        arrows = VGroup(*[CurvedArrow(pos[i] + (pos[(i + 1) % 3] - pos[i]) * 0.3, pos[(i + 1) % 3] - (pos[(i + 1) % 3] - pos[i]) * 0.3, angle=-0.6, color=CHALK["soft"], stroke_width=6) for i in range(3)])
        step = max(0.35, (L - 1.2) / 3 - 0.2)
        for i in range(3):
            self.play(DrawBorderThenFill(nodes[i]) if False else Create(nodes[i][0]), FadeIn(nodes[i][1], scale=0.6), run_time=0.4)
            self.play(Create(arrows[i]), run_time=0.3)
        hold(self, L, 2.1)


# ---------------- Day 15 · Pasang Lhamu Sherpa · blueprint ----------------
def mountain():
    pts = [[-4.4, -3.6, 0], [-3.0, -2.0, 0], [-2.2, -2.5, 0], [-0.9, -0.2, 0], [-0.3, -0.6, 0], [0.6, 2.9, 0], [1.4, 1.2, 0], [2.4, -0.4, 0], [3.2, -1.6, 0], [4.4, -3.6, 0]]
    m = VMobject(color=BLUE["main"], stroke_width=6).set_points_as_corners(pts)
    return m, np.array(pts[5])


def alt_scene(scene, L, frac, label, col, flag=False):
    m, top = mountain()
    ax = Line([-4.2, -3.6, 0], [-4.2, 3.4, 0], color=BLUE["soft"], stroke_width=3)
    ticks = VGroup(*[VGroup(Line([-4.3, y, 0], [-4.1, y, 0], color=BLUE["soft"], stroke_width=3)) for y in np.linspace(-3.6, 2.9, 6)])
    scene.play(Create(m), Create(ax), FadeIn(ticks), run_time=0.7)
    y = -3.6 + (2.9 + 3.6) * frac
    line = DashedLine([-4.2, y, 0], [4.2, y, 0], color=col, stroke_width=5, dash_length=0.18)
    lab = T(label, 40, col).move_to([-2.4, y + 0.45, 0])
    climber = Dot([-4.0, -3.4, 0], radius=0.14, color=BLUE["two"])
    path = VMobject().set_points_smoothly([[-4.0, -3.4, 0], [-2.6, -1.9, 0], [-1.0, -0.1, 0], [0.6 - (1 - frac) * 1.2, y, 0]])
    scene.play(Create(line), FadeIn(lab), run_time=0.4)
    scene.add(climber)
    scene.play(MoveAlongPath(climber, path), run_time=min(1.6, L - 1.6))
    used = 1.1 + min(1.6, L - 1.6)
    if flag:
        pole = Line(top, top + UP * 0.9, color=BLUE["ink"], stroke_width=5)
        fl = Polygon(top + UP * 0.9, top + UP * 0.6 + RIGHT * 0.6, top + UP * 0.3, color=BLUE["two"], fill_color=BLUE["two"], fill_opacity=1, stroke_width=2)
        scene.play(Create(pole), FadeIn(fl, scale=0.4), run_time=0.4)
        used += 0.4
    hold(scene, L, used)


class M15_Alt1(Scene):
    def construct(self):
        alt_scene(self, shot_len("d15_pasang", 2), 8000 / 8849, "~8,000 m", BLUE["ink"])


class M15_Alt2(Scene):
    def construct(self):
        alt_scene(self, shot_len("d15_pasang", 3), 8748 / 8849, "~8,748 m", BLUE["two"])


class M15_Summit(Scene):
    def construct(self):
        alt_scene(self, shot_len("d15_pasang", 5), 1.0, "8,849 m", BLUE["two"], flag=True)


# ---------------- Day 16 · Kobe Bryant · neon ----------------
class M16_One(Scene):            # many areas, one lights up
    def construct(self):
        L = shot_len("d16_kobe", 3)
        g = VGroup(*[Circle(radius=0.42, color=NEON["soft"], stroke_width=5).move_to([(i % 5 - 2) * 1.5, (i // 5 - 2) * 1.5, 0]) for i in range(25)])
        self.play(LaggedStart(*[Create(c) for c in g], lag_ratio=0.03), run_time=0.8)
        one = g[12]
        self.play(*[c.animate.set_stroke(opacity=0.15) for c in g if c is not one],
                  one.animate.set_stroke(color=NEON["main"], width=12).set_fill(NEON["main"], 0.35).scale(1.5), run_time=0.6)
        hold(self, L, 1.4)


class M16_Map(Scene):            # the journey: pick -> study -> practice -> review -> again
    def construct(self):
        L = shot_len("d16_kobe", 5)
        names = ["PICK", "STUDY", "PRACTICE", "REVIEW"]
        pos = [np.array(p) for p in ([-2.6, 2.4, 0], [2.6, 1.0, 0], [-2.2, -0.8, 0], [2.4, -2.8, 0])]
        path = VMobject(color=NEON["two"], stroke_width=6).set_points_smoothly(pos)
        path.set_stroke(opacity=0.6)
        nodes = VGroup(*[VGroup(Dot(p, radius=0.22, color=NEON["main"]), T(n, 38, NEON["ink"]).next_to(p, DOWN if i % 2 else UP, 0.25)) for i, (n, p) in enumerate(zip(names, pos))])
        runner = Dot(pos[0], radius=0.16, color=NEON["two"])
        self.play(Create(path), run_time=0.6)
        self.add(runner)
        seg = (min(L - 1.0, 3.2)) / 4
        self.play(FadeIn(nodes[0], scale=0.5), run_time=0.25)
        used = 0.85
        for i in range(1, 4):
            sub = VMobject().set_points_smoothly([pos[i - 1], (pos[i - 1] + pos[i]) / 2 + np.array([0.3 * (-1) ** i, 0, 0]), pos[i]])
            self.play(MoveAlongPath(runner, sub), FadeIn(nodes[i], scale=0.5), run_time=seg)
            used += seg
        back = CurvedArrow(pos[3] + RIGHT * 0.5, pos[0] + LEFT * 0.5, angle=-1.6, color=NEON["main"], stroke_width=5)
        self.play(Create(back), run_time=0.4)
        hold(self, L, used + 0.4)


class M16_Timer(Scene):          # thirty focused minutes
    def construct(self):
        L = shot_len("d16_kobe", 6)
        ring = Circle(radius=3.2, color=NEON["soft"], stroke_width=10)
        self.play(Create(ring), run_time=0.4)
        v = ValueTracker(0.001)
        arc = always_redraw(lambda: Arc(radius=3.2, start_angle=PI / 2, angle=-TAU * v.get_value(), color=NEON["main"], stroke_width=18))
        num = always_redraw(lambda: T(f"{int(round(30 * v.get_value()))}", 150, NEON["ink"]))
        lab = T("MIN", 44, NEON["two"]).shift(DOWN * 1.3)
        self.add(arc, num, lab)
        self.play(v.animate.set_value(1), run_time=max(0.8, L - 1.0), rate_func=smooth)
        hold(self, L, 0.4 + max(0.8, L - 1.0))


# ---------------- Day 17 · Clean space · studio light ----------------
def shapes(seed):
    rnd = random.Random(seed)
    g = VGroup()
    for i in range(16):
        k = i % 3
        m = Circle(radius=0.34) if k == 0 else Square(0.62) if k == 1 else Triangle().scale(0.42)
        m.set_stroke(STUDIO["ink"], 6).set_fill(STUDIO["main"] if i % 4 == 0 else STUDIO["ink"], 0.85 if i % 4 == 0 else 0.0)
        m.move_to([rnd.uniform(-3.6, 3.6), rnd.uniform(-3.4, 3.4), 0]).rotate(rnd.uniform(0, 1))
        g.add(m)
    return g


class M17_Compete(Scene):        # scattered shapes jostle for attention
    def construct(self):
        L = shot_len("d17_clean", 1)
        g = shapes(3)
        self.play(LaggedStart(*[FadeIn(m, scale=0.3) for m in g], lag_ratio=0.05), run_time=1.0)
        t = 0.0
        while t + 0.5 < L - 1.2:
            self.play(*[m.animate.shift([random.uniform(-0.18, 0.18), random.uniform(-0.18, 0.18), 0]).rotate(random.uniform(-0.25, 0.25)) for m in g], run_time=0.5, rate_func=there_and_back)
            t += 0.5
        hold(self, L, 1.0 + t)


class M17_Group(Scene):          # ...then they snap into order
    def construct(self):
        L = shot_len("d17_clean", 2)
        g = shapes(3)
        self.add(g)
        order = sorted(range(16), key=lambda i: (i % 3, i))
        targets = [np.array([(j % 4 - 1.5) * 1.6, (1.5 - j // 4) * 1.6, 0]) for j in range(16)]
        self.play(*[g[i].animate.move_to(targets[j]).set_angle(0) if hasattr(g[i], "set_angle") else g[i].animate.move_to(targets[j]) for j, i in enumerate(order)], run_time=0.9)
        box = RoundedRectangle(corner_radius=0.3, width=7.0, height=7.0, color=STUDIO["main"], stroke_width=7)
        self.play(Create(box), run_time=0.5)
        hold(self, L, 1.4)


class M17_Clear(Scene):          # clear the desk, put back three things
    def construct(self):
        L = shot_len("d17_clean", 5)
        desk = RoundedRectangle(corner_radius=0.2, width=8.0, height=4.6, color=STUDIO["ink"], stroke_width=7)
        rnd = random.Random(9)
        junk = VGroup(*[RoundedRectangle(corner_radius=0.08, width=rnd.uniform(0.5, 1.3), height=rnd.uniform(0.3, 0.9), color=STUDIO["soft"], stroke_width=5).move_to([rnd.uniform(-3.2, 3.2), rnd.uniform(-1.7, 1.7), 0]).rotate(rnd.uniform(-0.6, 0.6)) for _ in range(14)])
        self.play(Create(desk), FadeIn(junk, lag_ratio=0.03), run_time=0.6)
        self.play(*[j.animate.shift((j.get_center() / (np.linalg.norm(j.get_center()) + 0.01)) * 7).set_opacity(0) for j in junk], run_time=0.8, rate_func=rush_into)
        keep = VGroup(
            VGroup(RoundedRectangle(corner_radius=0.08, width=1.6, height=2.1, color=STUDIO["main"], stroke_width=7), T("BOOK", 28, STUDIO["ink"])).move_to([-2.3, 0, 0]),
            VGroup(Line([0, -1, 0], [0, 1, 0], color=STUDIO["ink"], stroke_width=12), T("PEN", 28, STUDIO["ink"]).shift(DOWN * 1.4)).move_to([0, -0.2, 0]),
            VGroup(RoundedRectangle(corner_radius=0.25, width=0.9, height=1.8, color=STUDIO["main"], stroke_width=7), T("WATER", 26, STUDIO["ink"]).shift(DOWN * 1.3)).move_to([2.3, -0.2, 0]),
        )
        self.play(LaggedStart(*[FadeIn(k, shift=DOWN * 0.6) for k in keep], lag_ratio=0.35), run_time=min(1.2, L - 1.6))
        hold(self, L, 1.4 + min(1.2, L - 1.6))


# ---------------- Day 18 · Yuvraj Singh · evidence wall ----------------
class M18_Stats(Scene):          # 362 runs · 15 wickets count up
    def construct(self):
        L = shot_len("d18_yuvraj", 1)
        v = ValueTracker(0)
        runs = always_redraw(lambda: T(f"{int(362 * v.get_value())}", 170, WALL["ink"]).move_to([0, 1.9, 0]))
        wk = always_redraw(lambda: T(f"{int(15 * v.get_value())}", 170, WALL["main"]).move_to([0, -1.6, 0]))
        l1, l2 = T("RUNS", 50, WALL["soft"]).move_to([0, 0.5, 0]), T("WICKETS", 50, WALL["soft"]).move_to([0, -3.0, 0])
        self.add(runs, wk)
        self.play(FadeIn(l1), FadeIn(l2), v.animate.set_value(1), run_time=min(2.2, L - 0.8), rate_func=rush_from)
        hold(self, L, min(2.2, L - 0.8))


class M18_String(Scene):         # red string: diagnosis -> chemo -> return
    def construct(self):
        L = shot_len("d18_yuvraj", 6)
        pts = [np.array(p) for p in ([-3.0, 2.8, 0], [2.6, 0.9, 0], [-2.4, -1.2, 0], [2.8, -3.0, 0])]
        labels = ["FEB 2012", "CHEMO ×3", "SEP 2012", "BACK!"]
        pins = VGroup(*[Dot(p, radius=0.2, color=WALL["pin"]) for p in pts])
        cards = VGroup(*[VGroup(Rectangle(width=2.9, height=1.0, color=WALL["ink"], stroke_width=4, fill_color="#fbf6ea", fill_opacity=1), T(t, 36, WALL["main"] if i == 3 else WALL["ink"])).move_to(p + DOWN * 0.65) for i, (t, p) in enumerate(zip(labels, pts))])
        used = 0
        step = max(0.3, (L - 0.8) / 4 - 0.25)
        for i in range(4):
            anims = [FadeIn(cards[i], shift=DOWN * 0.3), GrowFromCenter(pins[i])]
            if i:
                anims.append(Create(Line(pts[i - 1], pts[i], color=WALL["main"], stroke_width=6)))
            self.play(*anims, run_time=min(0.5, step))
            used += min(0.5, step)
        self.bring_to_front(pins)
        hold(self, L, used)


# ---------------- Day 19 · Small daily rituals · charcoal + gold ----------------
class M19_Curve(Scene):          # automaticity rises then plateaus; median 66 days
    def construct(self):
        L = shot_len("d19_rituals", 1)
        ax = Axes(x_range=[0, 120, 20], y_range=[0, 1, 0.25], x_length=7.4, y_length=5.2,
                  axis_config={"color": GOLD["soft"], "include_ticks": False, "stroke_width": 4})
        xl, yl = T("days", 34, GOLD["soft"], bold=False).next_to(ax.x_axis, DOWN, 0.2), T("automatic", 34, GOLD["soft"], bold=False).next_to(ax.y_axis, UP, 0.2).align_to(ax.y_axis, LEFT)
        c = ax.plot(lambda x: 0.95 * (1 - math.exp(-x / 22)), x_range=[0, 120], color=GOLD["main"], stroke_width=8)
        self.play(Create(ax), FadeIn(xl), FadeIn(yl), run_time=0.6)
        self.play(Create(c), run_time=min(1.8, L - 2.2))
        x66 = ax.c2p(66, 0)
        mark = DashedLine(x66, ax.c2p(66, 0.95 * (1 - math.exp(-3))), color=GOLD["ink"], stroke_width=5)
        lab = T("66", 80, GOLD["ink"]).next_to(mark, UP, 0.2)
        self.play(Create(mark), FadeIn(lab, scale=0.5), run_time=0.5)
        hold(self, L, 1.1 + min(1.8, L - 2.2))


class M19_Range(Scene):          # 18 ... 66 ... 254
    def construct(self):
        L = shot_len("d19_rituals", 2)
        nl = NumberLine(x_range=[0, 260, 20], length=6.8, color=GOLD["soft"], include_ticks=True, stroke_width=4)
        span = Line(nl.n2p(18), nl.n2p(254), color=GOLD["main"], stroke_width=16)
        d18, d254, d66 = Dot(nl.n2p(18), radius=0.16, color=GOLD["ink"]), Dot(nl.n2p(254), radius=0.16, color=GOLD["ink"]), Dot(nl.n2p(66), radius=0.22, color=GOLD["ink"])
        l18, l254, l66 = T("18", 64, GOLD["ink"]).next_to(d18, UP, 0.35), T("254", 64, GOLD["ink"]).next_to(d254, UP, 0.35), T("66", 52, GOLD["main"]).next_to(d66, DOWN, 0.45)
        self.play(Create(nl), run_time=0.4)
        self.play(GrowFromCenter(d18), FadeIn(l18), run_time=0.3)
        self.play(Create(span), run_time=0.8)
        self.play(GrowFromCenter(d254), FadeIn(l254), GrowFromCenter(d66), FadeIn(l66), run_time=0.4)
        hold(self, L, 1.9)


class M19_Chain(Scene):          # anchor habit -> tiny new habit
    def construct(self):
        L = shot_len("d19_rituals", 6)

        def card(txt, col, y):
            return VGroup(RoundedRectangle(corner_radius=0.25, width=6.6, height=1.35, color=col, stroke_width=6), T(txt, 44, col)).move_to([0, y, 0])
        a1, b1 = card("BRUSH TEETH", GOLD["soft"], 2.8), card("READ 1 PAGE", GOLD["main"], 1.0)
        a2, b2 = card("COFFEE", GOLD["soft"], -1.0), card("WRITE 1 LINE", GOLD["main"], -2.8)
        ar1 = Arrow(a1.get_bottom(), b1.get_top(), color=GOLD["ink"], buff=0.08, stroke_width=6)
        ar2 = Arrow(a2.get_bottom(), b2.get_top(), color=GOLD["ink"], buff=0.08, stroke_width=6)
        half = L / 2
        self.play(FadeIn(a1, shift=RIGHT * 0.4), run_time=0.35)
        self.play(GrowArrow(ar1), FadeIn(b1, shift=DOWN * 0.3), run_time=0.5)
        self.wait(max(0.05, half - 1.0))
        self.play(FadeIn(a2, shift=RIGHT * 0.4), run_time=0.35)
        self.play(GrowArrow(ar2), FadeIn(b2, shift=DOWN * 0.3), run_time=0.5)
        hold(self, L, 1.7 + max(0.05, half - 1.0))

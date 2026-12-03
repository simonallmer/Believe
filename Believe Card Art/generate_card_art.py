# -*- coding: utf-8 -*-
"""
BELIEVE — card art generator (V2, Art Deco edition)

Rebuilds the 21 category backgrounds of the printed German deck as clean vectors,
plus the Art Deco card back and the BELIEVE wordmark.

    python3 generate_card_art.py

Writes
    Believe Card Art/backgrounds/NN-<kategorie>.svg   full card, 63 x 88 mm, as printed (frame + edge shade)
    Believe Card Art/tiles/<kategorie>.svg            one seamless repeat of the pattern (for anything else)
    Believe Card Art/card-back.svg                    the card back, 63 x 88 mm
    Believe Card Art/believe-logo.svg                 the wordmark (GT Sectra Black, outlined)
    assets/patterns/<kategorie>.svg, assets/card-back.svg, assets/believe-logo.svg   (copies the app uses)
    src/patterns.js                                   repeat size of each pattern, for the app

Units: 1 unit = 0.1 mm, so a card is 630 x 880.
Tones measured from the print sheet: ground #0b0807, line #5e5957 (dark cards);
Phantom is the negative: ground #c8c0bc, line #544a47.
"""
import math
import os
import shutil

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT_BG = os.path.join(HERE, "backgrounds")
OUT_TILE = os.path.join(HERE, "tiles")
APP = os.path.join(ROOT, "assets")

W, H = 630, 880
BG, LINE = "#0b0807", "#5e5957"
PH_BG, PH_LINE = "#c8c0bc", "#544a47"
SW = 2.4
RED = "#c8102e"

TAU = math.tau


# ─── geometry helpers ──────────────────────────────────────────────
def f(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def P(pts, close=True):
    d = "M" + " L".join(f"{f(x)},{f(y)}" for x, y in pts)
    return d + (" Z" if close else "")


def path(d, sw=None, fill="none", extra=""):
    s = f' stroke-width="{f(sw)}"' if sw else ""
    fl = f' fill="{fill}"' if fill != "none" else ""
    return f'<path d="{d}"{s}{fl}{extra}/>'


def circle(r, cx=0, cy=0, sw=None):
    s = f' stroke-width="{f(sw)}"' if sw else ""
    return f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}"{s}/>'


def line(x1, y1, x2, y2, sw=None):
    s = f' stroke-width="{f(sw)}"' if sw else ""
    return f'<line x1="{f(x1)}" y1="{f(y1)}" x2="{f(x2)}" y2="{f(y2)}"{s}/>'


def diamond(rx, ry=None):
    ry = rx if ry is None else ry
    return P([(0, -ry), (rx, 0), (0, ry), (-rx, 0)])


def ngon(n, r, rot=0.0, sx=1.0, sy=1.0):
    return P([(sx * r * math.cos(rot + TAU * k / n), sy * r * math.sin(rot + TAU * k / n)) for k in range(n)])


def star4(R, r, Ry=None):
    Ry = R if Ry is None else Ry
    pts = []
    for k in range(8):
        a = -math.pi / 2 + k * math.pi / 4
        if k % 2 == 0:
            rr = Ry if k % 4 == 0 else R
        else:
            rr = r
        pts.append((rr * math.cos(a), rr * math.sin(a)))
    return P(pts)


def rect(hw, hh):
    return P([(-hw, -hh), (hw, -hh), (hw, hh), (-hw, hh)])


def nest(shape, scales, sws=None):
    """The same outline at several sizes, one inside the other."""
    out = []
    for i, s in enumerate(scales):
        sw = sws[i] if sws else None
        out.append(f'<g transform="scale({f(s)})">{path(shape, sw / s if sw else SW / s)}</g>')
    return "".join(out)


# ─── the 21 patterns ───────────────────────────────────────────────
# Each pattern: tile size (w, h) and motifs placed in it. Placement is repeated
# on the neighbouring tiles too, so the tile is seamless.
PATTERNS = {}


def pattern(key, de, en, w, h, items, ground=BG, ink=LINE):
    PATTERNS[key] = dict(key=key, de=de, en=en, w=w, h=h, items=items, ground=ground, ink=ink)


def stagger(motif_a, w, h, motif_b=None):
    return [(motif_a, 0, 0), (motif_b or motif_a, w / 2, h / 2)]


# 01 Charakter — nested square diamonds, staggered
m = "".join(path(diamond(r)) for r in (18.5, 12.5, 6.5))
pattern("charakter", "Charakter", "Character", 77, 77, stagger(m, 77, 77))

# 02 Tier — wide nested lozenges, staggered
m = "".join(path(diamond(rx, ry)) for rx, ry in ((18, 8), (12, 5.3), (6, 2.6)))
pattern("tier", "Tier", "Animal", 55, 55, stagger(m, 55, 55))

# 03 Objekt — ladder crosses and nested diamonds on a checkerboard
cross = P([(-5, -18.5), (5, -18.5), (5, -5), (18.5, -5), (18.5, 5), (5, 5), (5, 18.5), (-5, 18.5),
           (-5, 5), (-18.5, 5), (-18.5, -5), (-5, -5)])
rungs = "".join(line(-5, y, 5, y) + line(y, -5, y, 5) for y in (-12, 12))
m_cross = path(cross) + line(0, -18.5, 0, 18.5, 1.4) + line(-18.5, 0, 18.5, 0, 1.4) + rungs
m_dia = "".join(path(diamond(r)) for r in (19.5, 13.5, 7.5))
m_cross = f'<g transform="scale(1.12)">{m_cross}</g>'
m_dia = f'<g transform="scale(1.1)">{m_dia}</g>'
pattern("objekt", "Objekt", "Object", 68, 68, stagger(m_cross, 68, 68, m_dia))

# 04 Fahrzeug — nested hexagons in a honeycomb
hexa = ngon(6, 1, rot=math.pi / 2)
m = "".join(f'<g transform="scale({f(r)})">{path(hexa, SW / r)}</g>' for r in (32, 21.5, 11))
pattern("fahrzeug", "Fahrzeug", "Vehicle", 62, 106, stagger(m, 62, 106))

# 05 Siedlung — nested four-point stars
m = "".join(path(star4(R, R * 0.3)) for R in (33, 22, 11))
pattern("siedlung", "Siedlung", "Settlement", 78, 78, stagger(m, 78, 78))

# 06 Lebensraum — nested octagons
octa = ngon(8, 1, rot=math.pi / 8)
m = "".join(f'<g transform="scale({f(r)})">{path(octa, SW / r)}</g>' for r in (26, 18.5, 10.5))
pattern("lebensraum", "Lebensraum", "Habitat", 76, 76, stagger(m, 76, 76))

# 07 Kontinent — concentric rings
m = "".join(circle(r) for r in (17.5, 11.5, 6))
pattern("kontinent", "Kontinent", "Continent", 64, 64, stagger(m, 64, 64))

# 08 Unterhaltung — long gems, standing and lying, alternating
gem = P([(0, -1), (0.62, -0.55), (0.62, 0.55), (0, 1), (-0.62, 0.55), (-0.62, -0.55)])
def gem_n(rot):
    return "".join(f'<g transform="rotate({rot}) scale({f(s)})">{path(gem, SW / s)}</g>' for s in (28, 19, 10))
pattern("unterhaltung", "Unterhaltung", "Entertainment", 77, 77, stagger(gem_n(0), 77, 77, gem_n(90)))

# 09 Rolle — nested squares and nested diamonds, checkerboard
m_sq = "".join(path(rect(r, r)) for r in (25, 16.5, 8))
m_di = "".join(path(diamond(r)) for r in (27.5, 18.5, 9.5))
pattern("rolle", "Rolle", "Role", 73, 73, stagger(m_sq, 73, 73, m_di))

# 10 Bindung — bands of interlocking triangles between double rules
def bindung_items(w=118, h=118):
    k = w / 77
    tri_h = 47 * k
    m = line(-w, 0, w, 0, 2.0) + line(-w, 6.5 * k, w, 6.5 * k, 1.4)
    for cx in (0, w):              # standing triangles, base on the next band's rule
        y0 = h - 3 * k
        m += path(P([(cx - w / 2, y0), (cx, y0 - tri_h), (cx + w / 2, y0)]))
        m += path(P([(cx - w / 2 + 9 * k, y0), (cx, y0 - tri_h + 15.5 * k), (cx + w / 2 - 9 * k, y0)]), 1.8)
        m += path(P([(cx - 9 * k, y0 - 6 * k), (cx, y0 - 21 * k), (cx + 9 * k, y0 - 6 * k)]), 1.8)
    for cx in (w / 2, -w / 2):     # hanging triangles, from this band's rule
        y0 = 9.5 * k
        m += path(P([(cx - w / 2, y0), (cx, y0 + tri_h), (cx + w / 2, y0)]))
        m += path(P([(cx - w / 2 + 9 * k, y0), (cx, y0 + tri_h - 15.5 * k), (cx + w / 2 - 9 * k, y0)]), 1.8)
        m += path(P([(cx - 9 * k, y0 + 6 * k), (cx, y0 + 21 * k), (cx + 9 * k, y0 + 6 * k)]), 1.8)
    return [(m, 0, 0)]
pattern("bindung", "Bindung", "Bond", 118, 118, bindung_items())

# 11 Tageszeit — overlapping sunrise fans (scales): each fan hides the one behind it
def fan(r=31.5):
    m = path(f"M{f(-r)},0 A{f(r)},{f(r)} 0 0 1 {f(r)},0 Z", fill=BG, sw=0.01, extra=' stroke="none"')
    m += path(f"M{f(-r)},0 A{f(r)},{f(r)} 0 0 1 {f(r)},0")
    m += path(f"M{f(-r + 5)},0 A{f(r - 5)},{f(r - 5)} 0 0 1 {f(r - 5)},0")
    for a in (25, 50, 90, 130, 155):
        t = math.radians(a)
        m += line(0, 0, (r - 5) * math.cos(t), -(r - 5) * math.sin(t), 1.8)
    m += line(0, -r, 0, -r - 12)
    return m
pattern("tageszeit", "Tageszeit", "Time of Day", 63, 63, stagger(fan(26.5), 63, 63))

# 12 Temperatur — rising rays inside a diamond lattice
def rays(w=77, h=80):
    m = line(0, 0, -w / 2, -h / 2) + line(0, 0, w / 2, -h / 2)
    m += line(0, 0, 0, -h * 0.92)
    for a, L in ((9, 0.62), (18, 0.48), (-9, 0.62), (-18, 0.48)):
        t = math.radians(a)
        m += line(0, 0, h * L * math.sin(t) * 1.0, -h * L * math.cos(t), 1.8)
    return m
pattern("temperatur", "Temperatur", "Temperature", 77, 80, stagger(rays(), 77, 80))

# 13 Raum — double-ruled grid, a window in every cell, rosettes on alternate crossings
def raum_items(c=53):
    m = ""
    for k in (0, 1):
        x = k * c
        m += line(x - 3, -c, x - 3, 2 * c) + line(x + 3, -c, x + 3, 2 * c)
        m += line(-c, x - 3, 2 * c, x - 3) + line(-c, x + 3, 2 * c, x + 3)
    m += f'<rect x="{c/2-12}" y="{c/2-12}" width="24" height="24"/>'
    m += f'<rect x="{c*1.5-12}" y="{c/2-12}" width="24" height="24"/>'
    m += f'<rect x="{c/2-12}" y="{c*1.5-12}" width="24" height="24"/>'
    m += f'<rect x="{c*1.5-12}" y="{c*1.5-12}" width="24" height="24"/>'
    ros = f'<circle r="10" fill="{BG}"/>' + circle(10) + circle(5) + line(-10, 0, 10, 0, 1.6) + line(0, -10, 0, 10, 1.6)
    return [(m, 0, 0), (ros, 0, 0), (ros, c, c)]
pattern("raum", "Raum", "Space", 106, 106, raum_items())

# 14 Präsenz — stacked keystones in hexagonal cells, with plumb lines
def keystone():
    m = path(P([(-20, -22), (20, -22), (13, 20), (-13, 20)]))
    m += path(P([(-13, -15), (13, -15), (8.5, 13), (-8.5, 13)]), 1.8)
    m += line(0, -22, 0, 20, 1.5)
    m += line(-30, -22, 30, -22, 1.8)
    m += path(P([(-20, -22), (-29, -2), (-13, 20)], close=False), 1.8)
    m += path(P([(20, -22), (29, -2), (13, 20)], close=False), 1.8)
    return m
pattern("praesenz", "Präsenz", "Presence", 58, 60, stagger(keystone(), 58, 60))

# 15 Zustand — domed lenses with a horizon line
def lens(a=26):
    m = path(f"M{-a},0 C{-a*0.55},{-a*0.95} {a*0.55},{-a*0.95} {a},0 C{a*0.55},{a*0.42} {-a*0.55},{a*0.42} {-a},0 Z")
    m += path(f"M{-a*0.8},0 C{-a*0.45},{-a*0.66} {a*0.45},{-a*0.66} {a*0.8},0", 1.8)
    m += path(f"M{-a*0.8},0 C{-a*0.45},{a*0.24} {a*0.45},{a*0.24} {a*0.8},0", 1.6)
    m += line(-a, 0, a, 0, 1.6)
    return m
pattern("zustand", "Zustand", "State", 77, 76, stagger(lens(), 77, 76))

# 16 Zeitspanne — square grid with diagonals, rosettes where they meet
def zeit_items(c=41.5):
    w = 2 * c
    m = ""
    for k in range(-1, 3):
        m += line(k * c, -w, k * c, 2 * w, 2.0) + line(-w, k * c, 2 * w, k * c, 2.0)
    for k in range(-2, 3):
        m += line(k * w - w, -w, k * w + 2 * w, 2 * w, 1.8) + line(k * w + 2 * w, -w, k * w - w, 2 * w, 1.8)
    gap = f'<rect x="-3.4" y="-3.4" width="6.8" height="6.8" fill="{BG}" stroke="none"/>'
    ros = f'<circle r="6" fill="{BG}"/>' + circle(6, sw=1.6) + "".join(
        line(0, 0, 6 * math.cos(TAU * k / 8), 6 * math.sin(TAU * k / 8), 1.1) for k in range(8))
    return [(m, 0, 0), (gap, c, 0), (gap, 0, c), (ros, 0, 0), (ros, c, c)]
pattern("zeitspanne", "Zeitspanne", "Timespan", 96, 96, zeit_items(48))

# 17 Emotion — petals with a bead at the tip
def petal():
    m = path("M0,-31 C14,-22 18,6 0,36 C-18,6 -14,-22 0,-31 Z")
    m += path("M0,-21 C9,-13 11,6 0,26 C-11,6 -9,-13 0,-21 Z", 1.8)
    m += f'<circle cx="0" cy="-34" r="3.2" fill="{BG}" stroke-width="1.6"/>'
    return m
pattern("emotion", "Emotion", "Emotion", 79, 79, stagger(petal(), 79, 79))

# 18 Wahrnehmung — nested arches with branching stems
def arches(w=78, h=94):
    m = ""
    for r, sw in ((19, SW), (13.5, 2.0), (8, 1.8)):
        m += path(f"M{-r},{h*0.5} L{-r},0 A{r},{r} 0 0 1 {r},0 L{r},{h*0.5}", sw)
    m += path(f"M{f(w/2)},{f(-h*0.18)} L{f(w/2)},{f(h*0.5)}", 1.8)
    m += line(w / 2, h * 0.02, w / 2 - 10, -h * 0.2, 1.8) + line(w / 2, h * 0.02, w / 2 + 10, -h * 0.2, 1.8)
    return m
pattern("wahrnehmung", "Wahrnehmung", "Perception", 78, 94, stagger(arches(), 78, 94))

# 19 Thema — interlocking rings around small targets
m = "".join(circle(r) for r in (30, 25.5)) + circle(11, sw=2.0) + circle(5, sw=2.0)
pattern("thema", "Thema", "Topic", 72, 72, stagger(m, 72, 72))

# 20 Zahl — pointed lancets over rounded niches
def lancet():
    m = path("M-21,40 L-21,-14 L0,-34 L21,-14 L21,40")
    m += path("M-14,40 L-14,-9 L0,-23 L14,-9 L14,40", 2.0)
    m += path("M-7.5,30 L-7.5,-4 L0,-12 L7.5,-4 L7.5,30 Z", 1.8)
    return m
pattern("zahl", "Zahl", "Number", 85, 96, stagger(lancet(), 85, 96))

# 21 Phantom — the negative card: big interlocking rings on pale ground
m = "".join(circle(r, sw=3.2) for r in (70, 61)) + "".join(circle(r, sw=3.0) for r in (37, 23, 10))
pattern("phantom", "Phantom", "Phantom", 154, 150, stagger(m, 154, 150), ground=PH_BG, ink=PH_LINE)

ORDER = ["charakter", "tier", "objekt", "fahrzeug", "siedlung", "lebensraum", "kontinent", "unterhaltung",
         "rolle", "bindung", "tageszeit", "temperatur", "raum", "praesenz", "zustand", "zeitspanne",
         "emotion", "wahrnehmung", "thema", "zahl", "phantom"]


# ─── rendering ─────────────────────────────────────────────────────
def tile_body(p):
    """Motifs of one tile plus their neighbours, drawn top to bottom (later rows cover earlier ones)."""
    placed = []
    for j in (-1, 0, 1):
        for i in (-1, 0, 1):
            for motif, x, y in p["items"]:
                placed.append((y + j * p["h"], x + i * p["w"], motif))
    placed.sort(key=lambda t: (t[0], t[1]))
    body = "".join(f'<g transform="translate({f(x)},{f(y)})">{m}</g>' for y, x, m in placed)
    body = body.replace(f'fill="{BG}"', f'fill="{p["ground"]}"')
    return (f'<g fill="none" stroke="{p["ink"]}" stroke-width="{SW}" stroke-linejoin="miter" '
            f'stroke-linecap="butt">{body}</g>')


def tile_svg(p):
    w, h = p["w"], p["h"]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}" width="{f(w)}" height="{f(h)}">'
            f'<rect width="{f(w)}" height="{f(h)}" fill="{p["ground"]}"/>{tile_body(p)}</svg>\n')


def pattern_def(p, pid, ox=W / 2, oy=H / 2):
    w, h = p["w"], p["h"]
    return (f'<pattern id="{pid}" patternUnits="userSpaceOnUse" x="{f(ox % w)}" y="{f(oy % h)}" '
            f'width="{f(w)}" height="{f(h)}"><rect width="{f(w)}" height="{f(h)}" fill="{p["ground"]}"/>'
            f'{tile_body(p)}</pattern>')


FRAME = 28  # dark border around the pattern, as on the print sheet


def card_svg(p, idx):
    pale = p["ground"] == PH_BG
    edge = "#080605"
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="63mm" height="88mm">
  <title>Believe · {p["de"]} / {p["en"]} — background</title>
  <defs>
    {pattern_def(p, "pat")}
    <linearGradient id="shadeX" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="{0.55 if not pale else 0.35}"/>
      <stop offset="0.06" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.94" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="{0.55 if not pale else 0.35}"/>
    </linearGradient>
    <linearGradient id="shadeY" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="{0.45 if not pale else 0.3}"/>
      <stop offset="0.04" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.96" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="{0.45 if not pale else 0.3}"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="{edge}"/>
  <g>
    <rect x="{FRAME}" y="{FRAME}" width="{W - 2 * FRAME}" height="{H - 2 * FRAME}" fill="url(#pat)"/>
    <rect x="{FRAME}" y="{FRAME}" width="{W - 2 * FRAME}" height="{H - 2 * FRAME}" fill="url(#shadeX)"/>
    <rect x="{FRAME}" y="{FRAME}" width="{W - 2 * FRAME}" height="{H - 2 * FRAME}" fill="url(#shadeY)"/>
  </g>
</svg>
'''


# ─── type: outline text from a font file ───────────────────────────
def text_path(font_path, text, size, tracking=0.0, kern=True):
    """Returns (svg path d, width, cap height) for `text` at `size` units, baseline at y=0."""
    font = TTFont(font_path)
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    s = size / upm
    pen = SVGPathPen(gs, ntos=lambda v: f(v))
    x = 0.0
    for i, ch in enumerate(text):
        if ch == " ":
            x += font["hmtx"][cmap[32]][0] + tracking * upm
            continue
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, x * s, 0))
        gs[g].draw(tp)
        x += font["hmtx"][g][0] + tracking * upm
    x -= tracking * upm
    cap = font["OS/2"].sCapHeight if hasattr(font["OS/2"], "sCapHeight") and font["OS/2"].sCapHeight else 0.7 * upm
    return pen.getCommands(), x * s, cap * s


SECTRA = os.path.join(ROOT, "GT-Sectra", "GT-Sectra-Black-Trial.woff2")
AZONIX = os.path.join(ROOT, "Azonix.otf")


def wordmark_parts(size):
    """BE · LIE · VE as three outlined paths laid out on one baseline."""
    font = TTFont(SECTRA)
    upm = font["head"].unitsPerEm
    parts, x = [], 0.0
    for chunk in ("BE", "LIE", "VE"):
        d, wdt, cap = text_path(SECTRA, chunk, size, tracking=0.0)
        parts.append((chunk, d, x, wdt))
        x += wdt + size * 0.0
    return parts, x, cap


def logo_svg():
    size = 200
    parts, total, cap = wordmark_parts(size)
    pad = 10
    gs = "".join(
        f'<path transform="translate({f(x + pad)},{f(cap + pad)})" d="{d}" fill="{RED if c == "LIE" else "url(#silver)"}"/>'
        for c, d, x, _ in parts)
    w, h = total + 2 * pad, cap + 2 * pad
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}" width="{f(w)}" height="{f(h)}">
  <title>BELIEVE</title>
  <defs>
    <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.48" stop-color="#e9e6e3"/>
      <stop offset="0.52" stop-color="#bdb8b4"/><stop offset="1" stop-color="#f4f2ef"/>
    </linearGradient>
  </defs>
  {gs}
</svg>
'''


# ─── the card back ─────────────────────────────────────────────────
def card_back_svg():
    cx, cy = W / 2, H / 2
    ink = "#8a817b"        # warm silver line, a step brighter than the faces
    ink2 = "#4a4441"
    parts, total, cap = wordmark_parts(92)
    lx = cx - total / 2
    ly = cy + cap / 2
    logo = "".join(
        f'<path transform="translate({f(lx + x)},{f(ly)})" d="{d}" fill="{RED if c == "LIE" else "url(#silver)"}"/>'
        for c, d, x, _ in parts)
    sa_d, sa_w, sa_cap = text_path(AZONIX, "SIMON ALLMER", 17, tracking=0.12)
    sa = f'<path transform="translate({f(cx - sa_w / 2)},{f(H - 168)})" d="{sa_d}" fill="#d9d4cf"/>'

    # sunburst: rays from the centre, kept inside the inner frame
    rays = ""
    n = 72
    for k in range(n):
        a = TAU * k / n
        r0 = 150
        r1 = 700
        sw = 1.6 if k % 2 == 0 else 0.8
        rays += line(cx + r0 * math.cos(a), cy + r0 * math.sin(a), cx + r1 * math.cos(a), cy + r1 * math.sin(a), sw)

    # stepped (ziggurat) frame: an inset rectangle with notched corners
    def stepped(inset, step):
        x0, y0, x1, y1 = inset, inset, W - inset, H - inset
        s = step
        return P([(x0 + 2 * s, y0), (x1 - 2 * s, y0), (x1 - 2 * s, y0 + s), (x1 - s, y0 + s), (x1 - s, y0 + 2 * s),
                  (x1, y0 + 2 * s), (x1, y1 - 2 * s), (x1 - s, y1 - 2 * s), (x1 - s, y1 - s), (x1 - 2 * s, y1 - s),
                  (x1 - 2 * s, y1), (x0 + 2 * s, y1), (x0 + 2 * s, y1 - s), (x0 + s, y1 - s), (x0 + s, y1 - 2 * s),
                  (x0, y1 - 2 * s), (x0, y0 + 2 * s), (x0 + s, y0 + 2 * s), (x0 + s, y0 + s), (x0 + 2 * s, y0 + s)])

    # fans at top and bottom centre
    def fan_at(x, y, flip):
        sgn = -1 if flip else 1
        g = ""
        for r in (64, 52, 40):
            g += path(f"M{f(x - r)},{f(y)} A{r},{r} 0 0 {1 if not flip else 0} {f(x + r)},{f(y)}", 1.8)
        for k in range(1, 12):
            a = math.pi * k / 12
            g += line(x + 16 * math.cos(a), y - sgn * 16 * math.sin(a), x + 40 * math.cos(a), y - sgn * 40 * math.sin(a), 1.3)
        g += circle(9, x, y - sgn * 0, 1.8)
        return g

    # corner fans (quarter suns) inside the stepped corners
    def corner(x, y, dx, dy):
        g = ""
        for r in (46, 36, 26):
            g += path(f"M{f(x + dx * r)},{f(y)} A{r},{r} 0 0 {1 if dx * dy > 0 else 0} {f(x)},{f(y + dy * r)}", 1.5)
        for k in range(1, 6):
            a = (math.pi / 2) * k / 6
            g += line(x + dx * 10 * math.cos(a), y + dy * 10 * math.sin(a), x + dx * 26 * math.cos(a), y + dy * 26 * math.sin(a), 1.1)
        return g

    # medallion: long octagon behind the wordmark
    def octo(hw, hh, c):
        return P([(cx - hw + c, cy - hh), (cx + hw - c, cy - hh), (cx + hw, cy - hh + c), (cx + hw, cy + hh - c),
                  (cx + hw - c, cy + hh), (cx - hw + c, cy + hh), (cx - hw, cy + hh - c), (cx - hw, cy - hh + c)])

    inner = 58
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="63mm" height="88mm">
  <title>Believe · card back</title>
  <defs>
    <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.48" stop-color="#e9e6e3"/>
      <stop offset="0.52" stop-color="#bdb8b4"/><stop offset="1" stop-color="#f4f2ef"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.62">
      <stop offset="0" stop-color="#2a2421"/><stop offset="0.55" stop-color="#110d0b"/><stop offset="1" stop-color="#070504"/>
    </radialGradient>
    <radialGradient id="raysFade" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0.2" stop-color="#fff" stop-opacity="0.9"/><stop offset="1" stop-color="#fff" stop-opacity="0.15"/>
    </radialGradient>
    <mask id="raysMask"><rect width="{W}" height="{H}" fill="url(#raysFade)"/></mask>
    <clipPath id="innerClip"><path d="{stepped(inner, 18)}"/></clipPath>
  </defs>
  <rect width="{W}" height="{H}" fill="#080605"/>
  <path d="{stepped(28, 22)}" fill="url(#glow)"/>
  <g clip-path="url(#innerClip)" mask="url(#raysMask)" stroke="{ink2}" fill="none">{rays}</g>
  <g fill="none" stroke="{ink}" stroke-width="2.2" stroke-linejoin="miter">
    <path d="{stepped(28, 22)}"/>
    <path d="{stepped(38, 20)}" stroke-width="1.2"/>
    <path d="{stepped(inner, 18)}" stroke-width="1.6"/>
    {fan_at(cx, inner, True)}
    {fan_at(cx, H - inner, False)}
    {corner(inner + 36, inner + 36, 1, 1)}
    {corner(W - inner - 36, inner + 36, -1, 1)}
    {corner(inner + 36, H - inner - 36, 1, -1)}
    {corner(W - inner - 36, H - inner - 36, -1, -1)}
  </g>
  <path d="{octo(236, 74, 30)}" fill="#0b0807" stroke="{ink}" stroke-width="2.2"/>
  <path d="{octo(224, 62, 25)}" fill="none" stroke="{ink}" stroke-width="1.1"/>
  <g fill="{ink}">
    <path d="{P([(cx, cy - 92), (cx + 9, cy - 83), (cx, cy - 74), (cx - 9, cy - 83)])}"/>
    <path d="{P([(cx, cy + 74), (cx + 9, cy + 83), (cx, cy + 92), (cx - 9, cy + 83)])}"/>
  </g>
  <g stroke="{ink}" stroke-width="1.4">
    {line(cx - 236, cy, cx - 262, cy)}{line(cx + 236, cy, cx + 262, cy)}
    {line(cx, cy - 92, cx, cy - 160)}{line(cx, cy + 92, cx, cy + 160)}
  </g>
  {logo}
  <rect x="{f(cx - sa_w / 2 - 16)}" y="{H - 196}" width="{f(sa_w + 32)}" height="40" fill="#0d0a09"/>
  {sa}
</svg>
'''


def main():
    os.makedirs(OUT_BG, exist_ok=True)
    os.makedirs(OUT_TILE, exist_ok=True)
    os.makedirs(os.path.join(APP, "patterns"), exist_ok=True)
    for i, key in enumerate(ORDER, 1):
        p = PATTERNS[key]
        with open(os.path.join(OUT_BG, f"{i:02d}-{key}.svg"), "w") as fh:
            fh.write(card_svg(p, i))
        t = tile_svg(p)
        with open(os.path.join(OUT_TILE, f"{key}.svg"), "w") as fh:
            fh.write(t)
        with open(os.path.join(APP, "patterns", f"{key}.svg"), "w") as fh:
            fh.write(t)
    with open(os.path.join(HERE, "card-back.svg"), "w") as fh:
        fh.write(card_back_svg())
    with open(os.path.join(HERE, "believe-logo.svg"), "w") as fh:
        fh.write(logo_svg())
    sizes = ",".join(f'"{k}":[{f(PATTERNS[k]["w"])},{f(PATTERNS[k]["h"])}]' for k in ORDER)
    with open(os.path.join(ROOT, "src", "patterns.js"), "w") as fh:
        fh.write("// Generated by Believe Card Art/generate_card_art.py — repeat size of each pattern, in card units (card = 630 x 880).\n"
                 f"const PATTERN_SIZE = {{{sizes}}};\n")
    shutil.copy(os.path.join(HERE, "card-back.svg"), os.path.join(APP, "card-back.svg"))
    shutil.copy(os.path.join(HERE, "believe-logo.svg"), os.path.join(APP, "believe-logo.svg"))
    print(f"{len(ORDER)} backgrounds, {len(ORDER)} tiles, card back and wordmark written.")


if __name__ == "__main__":
    main()

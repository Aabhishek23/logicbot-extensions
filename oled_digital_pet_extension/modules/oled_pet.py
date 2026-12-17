# ============================================================
# OLED Digital Pet, Emojis & Name Badge Library for SSD1306 (128x64)
# Built for MicroPython (ESP32 / ESP32-C3 / LogicBoard)
# ============================================================

from machine import Pin, I2C
import ssd1306
import math
from time import sleep_ms

try:
    import freesans20
    from writer_minimal import Writer
    _HAS_WRITER = True
except ImportError:
    _HAS_WRITER = False

_oled = None
_writer = None


def init(scl=8, sda=9, width=128, height=64, freq=400000):
    global _oled, _writer
    i2c = I2C(0, scl=Pin(int(scl)), sda=Pin(int(sda)), freq=freq)
    _oled = ssd1306.SSD1306_I2C(width, height, i2c)
    if _HAS_WRITER:
        _writer = Writer(_oled, freesans20)
    _oled.fill(0)
    _oled.show()
    return _oled


def _ensure_oled():
    global _oled
    if _oled is None:
        init()
    return _oled


def clear():
    oled = _ensure_oled()
    oled.fill(0)
    oled.show()


# ------------------------------------------------------------
# Primitive Drawing Helpers
# ------------------------------------------------------------
def _fill_ellipse(oled, cx, cy, rx, ry, color=1):
    for y in range(-ry, ry + 1):
        x_span = int(rx * math.sqrt(max(0.0, 1.0 - (y * y) / (ry * ry)))) if ry else rx
        oled.hline(cx - x_span, cy + y, 2 * x_span + 1, color)


def _fill_circle(oled, cx, cy, r, color=1):
    _fill_ellipse(oled, cx, cy, r, r, color)


def _fill_triangle(oled, x1, y1, x2, y2, x3, y3, color=1):
    pts = sorted([(x1, y1), (x2, y2), (x3, y3)], key=lambda p: p[1])
    (x1, y1), (x2, y2), (x3, y3) = pts
    if y1 == y3:
        return
    for y in range(int(y1), int(y3) + 1):
        xa = x1 + (x3 - x1) * (y - y1) / (y3 - y1)
        if y < y2:
            xb = x1 + (x2 - x1) * (y - y1) / (y2 - y1) if y2 != y1 else x2
        else:
            xb = x2 + (x3 - x2) * (y - y2) / (y3 - y2) if y3 != y2 else x3
        if xa > xb:
            xa, xb = xb, xa
        oled.hline(int(xa), y, max(1, int(xb - xa) + 1), color)


def _draw_smile(oled, x1, y1, x2, y2, curve_down=True):
    ctrl_y = y1 + 25 if curve_down else y1 - 25
    width = x2 - x1
    if width == 0:
        return
    for x in range(x1, x2 + 1):
        t = (x - x1) / width
        by = int((1 - t) ** 2 * y1 + 2 * (1 - t) * t * ctrl_y + t ** 2 * y2)
        if curve_down and by > y1:
            oled.vline(x, y1, by - y1, 1)
        elif not curve_down and by < y1:
            oled.vline(x, by, y1 - by, 1)


def _draw_teardrop(oled, cx, cy):
    oled.pixel(cx, cy, 1)
    oled.pixel(cx - 1, cy + 1, 1)
    oled.pixel(cx + 1, cy + 1, 1)
    for dy in range(2, 5):
        w = min(dy, 3)
        oled.hline(cx - w, cy + dy, 2 * w + 1, 1)
    for dy in range(5, 8):
        w = max(0, 3 - (dy - 5))
        oled.hline(cx - w, cy + dy, 2 * w + 1, 1)


# ------------------------------------------------------------
# Emoji Moods (from imoji/emoji_display.py)
# ------------------------------------------------------------
def show_emoji(mood="happy"):
    oled = _ensure_oled()
    oled.fill(0)
    m = str(mood or "happy").lower()

    if m == "surprised":
        _fill_ellipse(oled, 40, 22, 12, 13)
        _fill_ellipse(oled, 88, 22, 12, 13)
        _fill_circle(oled, 64, 50, 7)
    elif m == "wink":
        _fill_ellipse(oled, 40, 22, 11, 12)
        oled.fill_rect(76, 20, 24, 5, 1)
        _draw_smile(oled, 44, 42, 84, 42, True)
    elif m == "look_left":
        _fill_ellipse(oled, 30, 22, 11, 12)
        _fill_ellipse(oled, 78, 22, 11, 12)
        _draw_smile(oled, 38, 42, 74, 42, True)
    elif m == "look_right":
        _fill_ellipse(oled, 50, 22, 11, 12)
        _fill_ellipse(oled, 98, 22, 11, 12)
        _draw_smile(oled, 54, 42, 90, 42, True)
    elif m == "look_up":
        _fill_ellipse(oled, 40, 15, 11, 12)
        _fill_ellipse(oled, 88, 15, 11, 12)
        _draw_smile(oled, 44, 38, 84, 38, True)
    elif m == "look_down":
        _fill_ellipse(oled, 40, 29, 11, 12)
        _fill_ellipse(oled, 88, 29, 11, 12)
        _draw_smile(oled, 44, 46, 84, 46, True)
    elif m == "neutral":
        _fill_ellipse(oled, 40, 22, 11, 12)
        _fill_ellipse(oled, 88, 22, 11, 12)
        oled.fill_rect(46, 46, 36, 4, 1)
    elif m == "sad":
        _fill_ellipse(oled, 40, 22, 11, 12)
        _fill_ellipse(oled, 88, 22, 11, 12)
        _draw_smile(oled, 44, 54, 84, 54, False)
    elif m == "crying":
        _fill_ellipse(oled, 40, 22, 11, 12)
        _fill_ellipse(oled, 88, 22, 11, 12)
        _draw_smile(oled, 44, 54, 84, 54, False)
        _draw_teardrop(oled, 32, 38)
        _draw_teardrop(oled, 96, 42)
    else:  # happy
        _fill_ellipse(oled, 40, 22, 11, 12)
        _fill_ellipse(oled, 88, 22, 11, 12)
        _draw_smile(oled, 44, 42, 84, 42, True)

    oled.show()


def animate_emoji(anim="winking", loops=3):
    oled = _ensure_oled()
    loops = max(1, int(loops))
    a = str(anim or "winking").lower()

    if a == "looking_around":
        for _ in range(loops):
            for m in ("happy", "look_left", "look_up", "look_right", "look_down", "happy"):
                show_emoji(m)
                sleep_ms(320)
    elif a == "crying_left":
        for _ in range(loops):
            for ty in (34, 42, 50):
                oled.fill(0)
                _fill_ellipse(oled, 40, 22, 11, 12)
                _fill_ellipse(oled, 88, 22, 11, 12)
                _draw_smile(oled, 44, 54, 84, 54, False)
                _draw_teardrop(oled, 32, ty)
                oled.show()
                sleep_ms(220)
    elif a == "crying_right":
        for _ in range(loops):
            for ty in (34, 42, 50):
                oled.fill(0)
                _fill_ellipse(oled, 40, 22, 11, 12)
                _fill_ellipse(oled, 88, 22, 11, 12)
                _draw_smile(oled, 44, 54, 84, 54, False)
                _draw_teardrop(oled, 96, ty)
                oled.show()
                sleep_ms(220)
    elif a == "mood_change":
        for _ in range(loops):
            for m in ("happy", "surprised", "neutral", "sad", "crying", "wink", "happy"):
                show_emoji(m)
                sleep_ms(450)
    else:  # winking
        for _ in range(loops):
            show_emoji("happy")
            sleep_ms(450)
            show_emoji("wink")
            sleep_ms(260)
        show_emoji("happy")


# ------------------------------------------------------------
# Cute Cat Digital Pet Actions (blink, meow, sleep, scratch, look)
# ------------------------------------------------------------
def _draw_cat_face(oled, eye_state="open", look="center", meow=False, angry=False):
    oled.fill(0)
    # Ears
    _fill_triangle(oled, 24, 24, 34, 4, 48, 18, 1)
    _fill_triangle(oled, 104, 24, 94, 4, 80, 18, 1)
    # Head outline
    oled.hline(48, 18, 32, 1)
    oled.vline(24, 24, 28, 1)
    oled.vline(104, 24, 28, 1)
    oled.hline(32, 56, 64, 1)

    dx = -4 if look == "left" else (4 if look == "right" else 0)
    if eye_state == "closed":
        oled.hline(38, 34, 16, 1)
        oled.hline(74, 34, 16, 1)
    elif eye_state == "half":
        oled.fill_rect(40, 32, 14, 5, 1)
        oled.fill_rect(74, 32, 14, 5, 1)
    else:
        _fill_circle(oled, 46 + dx, 33, 7, 1)
        _fill_circle(oled, 82 + dx, 33, 7, 1)
        _fill_circle(oled, 48 + dx, 31, 2, 0)
        _fill_circle(oled, 84 + dx, 31, 2, 0)

    if angry:
        oled.line(36, 22, 54, 28, 1)
        oled.line(92, 22, 74, 28, 1)

    # Nose
    _fill_triangle(oled, 61, 41, 67, 41, 64, 45, 1)
    # Mouth
    if meow:
        _fill_ellipse(oled, 64, 50, 6, 4, 1)
        oled.text("MEOW!", 86, 2, 1)
    else:
        oled.line(64, 45, 58, 49, 1)
        oled.line(64, 45, 70, 49, 1)

    # Whiskers
    oled.line(8, 38, 26, 40, 1)
    oled.line(8, 46, 26, 45, 1)
    oled.line(102, 40, 120, 38, 1)
    oled.line(102, 45, 120, 46, 1)
    oled.show()


def cat_action(action="blink", loops=3):
    oled = _ensure_oled()
    loops = max(1, int(loops))
    act = str(action or "blink").lower()

    if act == "meow":
        for _ in range(loops):
            _draw_cat_face(oled, "open", "center", meow=False)
            sleep_ms(350)
            _draw_cat_face(oled, "open", "center", meow=True)
            sleep_ms(500)
        _draw_cat_face(oled, "open", "center", meow=False)
    elif act == "sleep":
        for i in range(loops * 4):
            oled.fill(0)
            breath = 1 if (i % 2 == 0) else 0
            # Blanket curve
            _fill_ellipse(oled, 64, 52 + breath, 42, 16, 1)
            # Cat head peeking out
            _fill_circle(oled, 46, 38 + breath, 15, 1)
            _fill_circle(oled, 46, 38 + breath, 12, 0)
            # Ears
            _fill_triangle(oled, 34, 28 + breath, 36, 18 + breath, 44, 25 + breath, 1)
            _fill_triangle(oled, 58, 28 + breath, 56, 18 + breath, 48, 25 + breath, 1)
            # Closed sleeping eyes
            oled.hline(38, 38 + breath, 6, 1)
            oled.hline(48, 38 + breath, 6, 1)
            # Floating Zzz
            zx = 76 + (i % 3) * 10
            zy = 24 - (i % 3) * 6
            oled.text("Z", zx, max(2, zy), 1)
            oled.text("z", zx + 10, max(2, zy - 6), 1)
            oled.show()
            sleep_ms(380)
    elif act == "scratch":
        for _ in range(loops):
            _draw_cat_face(oled, "open", "center", angry=True)
            sleep_ms(300)
            for s in range(1, 5):
                oled.fill(0)
                y_end = s * 15
                for sx in (36, 62, 88):
                    oled.line(sx + 10, 4, sx - 10, min(60, y_end), 1)
                    oled.line(sx + 11, 4, sx - 9, min(60, y_end), 1)
                oled.show()
                sleep_ms(110)
            sleep_ms(220)
        _draw_cat_face(oled, "open", "center")
    elif act == "look_around":
        for _ in range(loops):
            for d in ("center", "left", "center", "right", "center"):
                _draw_cat_face(oled, "open", d)
                sleep_ms(320)
    else:  # blink
        for _ in range(loops):
            _draw_cat_face(oled, "open", "center")
            sleep_ms(650)
            _draw_cat_face(oled, "half", "center")
            sleep_ms(90)
            _draw_cat_face(oled, "closed", "center")
            sleep_ms(120)
            _draw_cat_face(oled, "open", "center")
            sleep_ms(250)


# ------------------------------------------------------------
# Fun Scenes (Tea, Windy Clouds, Rainy Storm)
# ------------------------------------------------------------
def show_scene(scene="tea", duration=4):
    oled = _ensure_oled()
    steps = max(4, int(duration) * 4)
    sc = str(scene or "tea").lower()

    if sc == "windy":
        for i in range(steps):
            oled.fill(0)
            cx = (i * 8) % 140 - 10
            _fill_circle(oled, cx, 26, 10, 1)
            _fill_circle(oled, cx + 12, 22, 12, 1)
            _fill_circle(oled, cx + 24, 26, 10, 1)
            oled.hline(12, 48, 36, 1)
            oled.hline(58, 54, 44, 1)
            oled.show()
            sleep_ms(200)
    elif sc == "rainy":
        for i in range(steps):
            oled.fill(0)
            _fill_circle(oled, 46, 20, 12, 1)
            _fill_circle(oled, 64, 16, 14, 1)
            _fill_circle(oled, 82, 20, 12, 1)
            for rx in (40, 54, 68, 82):
                ry = 34 + ((i * 6 + rx) % 24)
                oled.line(rx, ry, rx - 3, min(62, ry + 6), 1)
            oled.show()
            sleep_ms(180)
    else:  # tea
        for i in range(steps):
            oled.fill(0)
            # Saucer & Cup
            oled.hline(34, 58, 60, 1)
            oled.rect(44, 34, 40, 24, 1)
            oled.rect(84, 40, 8, 12, 1)
            # Animated rising steam
            shift = 2 if (i % 2 == 0) else -2
            for sx in (54, 64, 74):
                oled.line(sx, 30, sx + shift, 22, 1)
                oled.line(sx + shift, 22, sx - shift, 14, 1)
            oled.text("TEA TIME", 32, 2, 1)
            oled.show()
            sleep_ms(220)


# ------------------------------------------------------------
# Name Badge & Digital Pet Stats HUD
# ------------------------------------------------------------
def show_badge(header="** AIPL **", line1="Logic", line2="BOT"):
    oled = _ensure_oled()
    oled.fill(0)
    oled.rect(0, 0, 128, 64, 1)
    oled.text(str(header)[:15], 10, 4, 1)
    if _writer is not None:
        _writer.set_textpos(18, 16)
        _writer.printstring(str(line1)[:10])
        _writer.set_textpos(36, 40)
        _writer.printstring(str(line2)[:10])
    else:
        oled.text(str(line1)[:14], 16, 26, 1)
        oled.text(str(line2)[:14], 16, 42, 1)
    oled.show()


def show_stats(pet_name="Milo", happiness=90, energy=80):
    oled = _ensure_oled()
    h = max(0, min(100, int(happiness)))
    e = max(0, min(100, int(energy)))
    oled.fill(0)
    oled.rect(0, 0, 128, 64, 1)
    oled.text("PET: " + str(pet_name)[:10], 8, 6, 1)
    oled.hline(4, 18, 120, 1)
    oled.text("HAPPY " + str(h) + "%", 8, 24, 1)
    oled.rect(8, 34, 112, 6, 1)
    oled.fill_rect(9, 35, int(110 * h / 100), 4, 1)
    oled.text("ENERGY " + str(e) + "%", 8, 44, 1)
    oled.rect(8, 54, 112, 6, 1)
    oled.fill_rect(9, 55, int(110 * e / 100), 4, 1)
    oled.show()

# ============================================================
# OLED Digital Pet, Emojis & Name Badge Library for SSD1306 (128x64)
# Exact pixel-art & animations ported from imoji/ folder:
#   - emoji_display.py (19 emojis + 5 animations)
#   - cat_animation.py (cat face, blink, wink, look, whisker, meow)
#   - sleeping_cat_animation.py (bezier blanket, Zzz, breath, ear twitch, peek)
#   - cat_scratch_animation.py (anger, zoom surge, paw & claws, screen damage)
#   - tea_animation.py (cup & saucer, pour, hot steam, sip)
#   - cloudy_weather.py (windy clouds, rainy, thunderstorm, clear sky)
#   - main.py (freesans20 name badge)
# ============================================================

from machine import Pin, I2C
import ssd1306
import math
import random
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
# Exact Shared Drawing Helpers (from imoji/)
# ------------------------------------------------------------
def draw_filled_ellipse(oled, cx, cy, rx, ry):
    for y in range(-ry, ry + 1):
        if ry != 0:
            x_span = int(rx * math.sqrt(1 - (y * y) / (ry * ry)))
        else:
            x_span = rx
        oled.hline(cx - x_span, cy + y, 2 * x_span + 1, 1)


def draw_smile(oled, x1, y1, x2, y2, curve_down=True):
    ctrl_y = y1 + 25 if curve_down else y1 - 25
    width = x2 - x1
    if width == 0:
        return
    for x in range(x1, x2 + 1):
        t = (x - x1) / width
        by = int((1 - t) ** 2 * y1 + 2 * (1 - t) * t * ctrl_y + t ** 2 * y2)
        if curve_down:
            if by > y1:
                oled.vline(x, y1, by - y1, 1)
        else:
            if by < y1:
                oled.vline(x, by, y1 - by, 1)


def draw_teardrop(oled, cx, cy):
    oled.pixel(cx, cy, 1)
    oled.pixel(cx - 1, cy + 1, 1)
    oled.pixel(cx + 1, cy + 1, 1)
    for dy in range(2, 5):
        w = min(dy, 3)
        oled.hline(cx - w, cy + dy, 2 * w + 1, 1)
    for dy in range(5, 8):
        w = max(3 - (dy - 5), 0)
        oled.hline(cx - w, cy + dy, 2 * w + 1, 1)


def fill_triangle(oled, x1, y1, x2, y2, x3, y3, color=1):
    pts = [(x1, y1), (x2, y2), (x3, y3)]
    pts.sort(key=lambda p: p[1])
    (x1, y1), (x2, y2), (x3, y3) = pts
    for y in range(y1, y2 + 1):
        xa = x1 + (x2 - x1) * (y - y1) // (y2 - y1) if y2 != y1 else x2
        xb = x1 + (x3 - x1) * (y - y1) // (y3 - y1) if y3 != y1 else x3
        x_start = min(xa, xb)
        x_end = max(xa, xb)
        oled.hline(x_start, y, x_end - x_start + 1, color)
    for y in range(y2 + 1, y3 + 1):
        xa = x2 + (x3 - x2) * (y - y2) // (y3 - y2) if y3 != y2 else x3
        xb = x1 + (x3 - x1) * (y - y1) // (y3 - y1) if y3 != y1 else x3
        x_start = min(xa, xb)
        x_end = max(xa, xb)
        oled.hline(x_start, y, x_end - x_start + 1, color)


def fill_circle(oled, cx, cy, r, color=1):
    if r < 0:
        return
    for dy in range(-r, r + 1):
        dx = int(math.sqrt(r * r - dy * dy))
        oled.hline(cx - dx, cy + dy, 2 * dx + 1, color)


def draw_bezier(oled, x0, y0, x1, y1, x2, y2, steps=15):
    prev_x, prev_y = x0, y0
    for i in range(1, steps + 1):
        t = i / steps
        x = int((1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t ** 2 * x2)
        y = int((1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t ** 2 * y2)
        oled.line(prev_x, prev_y, x, y, 1)
        prev_x, prev_y = x, y


def draw_z(oled, x, y, size):
    if size < 2:
        oled.pixel(x, y, 1)
        return
    oled.hline(x, y, size, 1)
    oled.line(x + size - 1, y, x, y + size - 1, 1)
    oled.hline(x, y + size - 1, size, 1)


# ------------------------------------------------------------
# Exact 19 Emojis from imoji/emoji_display.py
# ------------------------------------------------------------
def emoji_surprised(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_filled_ellipse(oled, 64, 50, 12, 10)
    oled.show()


def emoji_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_look_left_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(32, 12, 10, 10, 0)
    oled.fill_rect(79, 13, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_look_right_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(42, 12, 10, 10, 0)
    oled.fill_rect(90, 12, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_look_down_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 18, 10, 10, 0)
    oled.fill_rect(85, 18, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_look_up_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 5, 10, 10, 0)
    oled.fill_rect(85, 5, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_wink_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 23, 23, 5, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 23, 10, 5, 0)
    oled.fill_rect(85, 11, 10, 10, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_wink2_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 22, 23, 6, 1)
    oled.fill_rect(39, 11, 10, 11, 0)
    oled.fill_rect(86, 22, 10, 6, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_normal_happy(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 11, 10, 11, 0)
    oled.fill_rect(85, 11, 10, 11, 0)
    draw_smile(oled, 43, 46, 86, 46, curve_down=True)
    oled.show()


def emoji_neutral(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    oled.fill_rect(44, 43, 41, 10, 1)
    oled.show()


def emoji_sad(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    oled.show()


def emoji_sad_cry_left(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 41, 35)
    oled.show()


def emoji_sad_cry_left_mid(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 41, 38)
    oled.show()


def emoji_sad_cry_left_bottom(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 41, 56)
    oled.show()


def emoji_sad_cry_right(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 92, 29)
    oled.show()


def emoji_sad_cry_right_mid(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 92, 39)
    oled.show()


def emoji_sad_cry_right_bottom(oled):
    oled.fill(0)
    oled.fill_rect(32, 5, 23, 23, 1)
    oled.fill_rect(78, 5, 23, 23, 1)
    oled.fill_rect(39, 12, 10, 10, 0)
    oled.fill_rect(85, 12, 10, 10, 0)
    draw_smile(oled, 47, 48, 90, 48, curve_down=False)
    draw_teardrop(oled, 92, 55)
    oled.show()


def show_emoji(mood="happy"):
    oled = _ensure_oled()
    m = str(mood or "happy").lower()
    mapping = {
        "surprised": emoji_surprised,
        "happy": emoji_happy,
        "look_left": emoji_look_left_happy,
        "look_right": emoji_look_right_happy,
        "look_down": emoji_look_down_happy,
        "look_up": emoji_look_up_happy,
        "wink": emoji_wink_happy,
        "wink_right": emoji_wink2_happy,
        "normal_happy": emoji_normal_happy,
        "neutral": emoji_neutral,
        "sad": emoji_sad,
        "crying": emoji_sad_cry_left,
        "crying_right": emoji_sad_cry_right,
    }
    fn = mapping.get(m, emoji_happy)
    fn(oled)


def animate_emoji(anim="winking", loops=3):
    oled = _ensure_oled()
    loops = max(1, int(loops))
    a = str(anim or "winking").lower()

    if a == "crying_left":
        for _ in range(loops):
            emoji_sad_cry_left(oled)
            sleep_ms(300)
            emoji_sad_cry_left_mid(oled)
            sleep_ms(300)
            emoji_sad_cry_left_bottom(oled)
            sleep_ms(300)
            emoji_sad(oled)
            sleep_ms(300)
    elif a == "crying_right":
        for _ in range(loops):
            emoji_sad_cry_right(oled)
            sleep_ms(300)
            emoji_sad_cry_right_mid(oled)
            sleep_ms(300)
            emoji_sad_cry_right_bottom(oled)
            sleep_ms(300)
            emoji_sad(oled)
            sleep_ms(300)
    elif a == "looking_around":
        for _ in range(loops):
            emoji_happy(oled)
            sleep_ms(500)
            emoji_look_left_happy(oled)
            sleep_ms(500)
            emoji_happy(oled)
            sleep_ms(500)
            emoji_look_right_happy(oled)
            sleep_ms(500)
            emoji_look_up_happy(oled)
            sleep_ms(500)
            emoji_look_down_happy(oled)
            sleep_ms(500)
    elif a == "mood_change":
        for _ in range(loops):
            emoji_happy(oled)
            sleep_ms(800)
            emoji_neutral(oled)
            sleep_ms(800)
            emoji_sad(oled)
            sleep_ms(800)
            emoji_sad_cry_left(oled)
            sleep_ms(500)
            emoji_sad_cry_left_mid(oled)
            sleep_ms(500)
            emoji_sad_cry_left_bottom(oled)
            sleep_ms(500)
            emoji_neutral(oled)
            sleep_ms(800)
            emoji_happy(oled)
            sleep_ms(800)
    else:  # winking
        for _ in range(loops):
            emoji_happy(oled)
            sleep_ms(600)
            emoji_wink_happy(oled)
            sleep_ms(400)
            emoji_happy(oled)
            sleep_ms(600)
            emoji_wink2_happy(oled)
            sleep_ms(400)


# ------------------------------------------------------------
# Exact Cat Face & Animations (from imoji/Cat/cat_animation.py)
# ------------------------------------------------------------
def draw_cat_face(oled, eye_state="open", look="center", whisker_twitch=0, meow=False):
    oled.fill(0)
    oled.line(35, 25, 40, 5, 1)
    oled.line(40, 5, 52, 22, 1)
    oled.line(76, 22, 88, 5, 1)
    oled.line(88, 5, 93, 25, 1)
    fill_triangle(oled, 39, 21, 41, 10, 47, 20, 1)
    fill_triangle(oled, 79, 20, 87, 10, 89, 21, 1)
    oled.line(52, 22, 76, 22, 1)
    oled.line(35, 25, 32, 63, 1)
    oled.line(93, 25, 96, 63, 1)
    fill_triangle(oled, 55, 22, 57, 22, 56, 27, 1)
    fill_triangle(oled, 60, 22, 62, 22, 61, 29, 1)
    fill_triangle(oled, 66, 22, 68, 22, 67, 29, 1)
    fill_triangle(oled, 71, 22, 73, 22, 72, 27, 1)
    fill_triangle(oled, 61, 42, 67, 42, 64, 46, 1)

    if meow:
        fill_circle(oled, 64, 50, 4, 1)
        oled.rect(10, 2, 22, 12, 1)
        oled.text("MEOW", 12, 4, 1)
        oled.line(32, 10, 38, 18, 1)
    else:
        oled.line(64, 46, 62, 49, 1)
        oled.line(62, 49, 60, 49, 1)
        oled.line(60, 49, 58, 47, 1)
        oled.line(64, 46, 66, 49, 1)
        oled.line(66, 49, 68, 49, 1)
        oled.line(68, 49, 70, 47, 1)

    left_cx, right_cx = 51, 77
    if look == "left":
        left_cx, right_cx = 48, 74
    elif look == "right":
        left_cx, right_cx = 54, 80

    if eye_state == "open":
        fill_circle(oled, left_cx, 38, 4, 1)
        fill_circle(oled, right_cx, 38, 4, 1)
    elif eye_state == "wink":
        oled.hline(left_cx - 4, 38, 9, 1)
        fill_circle(oled, right_cx, 38, 4, 1)
    else:
        oled.hline(left_cx - 4, 38, 9, 1)
        oled.hline(right_cx - 4, 38, 9, 1)

    oled.line(32, 42, 10, 39 + whisker_twitch, 1)
    oled.line(31, 47, 13, 47, 1)
    oled.line(31, 52, 15, 55 - whisker_twitch, 1)
    oled.line(96, 42, 118, 39 + whisker_twitch, 1)
    oled.line(97, 47, 115, 47, 1)
    oled.line(97, 52, 113, 55 - whisker_twitch, 1)


# ------------------------------------------------------------
# Exact Sleeping Cat (from imoji/sleeping cat/sleeping_cat_animation.py)
# ------------------------------------------------------------
def draw_sleeping_cat(oled, breath_offset=0, ear_twitch=False, peek_eye=False):
    if ear_twitch:
        oled.line(22, 33, 27, 24, 1)
        oled.line(27, 24, 34, 30, 1)
        oled.line(25, 31, 27, 26, 1)
        oled.line(27, 26, 31, 29, 1)
    else:
        oled.line(22, 33, 26, 20, 1)
        oled.line(26, 20, 34, 30, 1)
        oled.line(25, 31, 26, 23, 1)
        oled.line(26, 23, 31, 29, 1)

    oled.line(46, 30, 54, 20, 1)
    oled.line(54, 20, 58, 33, 1)
    oled.line(49, 29, 53, 23, 1)
    oled.line(53, 23, 55, 31, 1)

    oled.line(34, 30, 46, 30, 1)
    draw_bezier(oled, 22, 33, 16, 42, 22, 54)
    draw_bezier(oled, 58, 33, 64, 42, 58, 54)

    oled.line(28, 43, 30, 45, 1)
    oled.line(30, 45, 32, 45, 1)
    oled.line(32, 45, 34, 43, 1)

    if peek_eye:
        oled.ellipse(49, 43, 3, 2, 1, True)
        oled.ellipse(49, 43, 1, 1, 0, True)
    else:
        oled.line(46, 43, 48, 45, 1)
        oled.line(48, 45, 50, 45, 1)
        oled.line(50, 45, 52, 43, 1)

    oled.line(38, 48, 36, 50, 1)
    oled.line(36, 50, 34, 49, 1)
    oled.line(38, 48, 40, 50, 1)
    oled.line(40, 50, 42, 49, 1)

    oled.hline(14, 44, 4, 1)
    oled.hline(14, 48, 4, 1)
    oled.hline(62, 44, 4, 1)
    oled.hline(62, 48, 4, 1)

    draw_bezier(oled, 22, 54, 18, 58, 25, 58)
    draw_bezier(oled, 58, 54, 52, 58, 62, 58)

    peak_y = 20 - breath_offset
    draw_bezier(oled, 56, 32, 75, peak_y, 120, 58)
    draw_bezier(oled, 65, 38, 85, peak_y + 4, 120, 58)
    oled.hline(10, 58, 110, 1)


class _SnoreGroup:
    def __init__(self):
        self.x = 35
        self.y = 16
        self.age = 0
        self.active = True

    def update(self):
        self.age += 1
        self.y -= 1.0
        self.x = 35 - self.age // 5 + int(2 * math.sin(self.age * 0.2))
        if self.y < -15:
            self.active = False


# ------------------------------------------------------------
# Exact Scratching Cat (from imoji/cat scratching/cat_scratch_animation.py)
# ------------------------------------------------------------
def draw_scratching_cat(oled, anger_level=0.0, scale=1.0, offset_x=0, offset_y=0):
    cx = 64 + offset_x
    cy = 32 + offset_y
    s_x = lambda val: int(cx + (val - 64) * scale)
    s_y = lambda val: int(cy + (val - 38) * scale)

    left_ear_tip_x = int(40 - 20 * anger_level)
    left_ear_tip_y = int(5 + 13 * anger_level)
    right_ear_tip_x = int(88 + 20 * anger_level)
    right_ear_tip_y = int(5 + 13 * anger_level)

    oled.line(s_x(35), s_y(25), s_x(left_ear_tip_x), s_y(left_ear_tip_y), 1)
    oled.line(s_x(left_ear_tip_x), s_y(left_ear_tip_y), s_x(52), s_y(22), 1)
    oled.line(s_x(76), s_y(22), s_x(right_ear_tip_x), s_y(right_ear_tip_y), 1)
    oled.line(s_x(right_ear_tip_x), s_y(right_ear_tip_y), s_x(93), s_y(25), 1)

    fill_triangle(oled, s_x(39), s_y(21), s_x(left_ear_tip_x + 2), s_y(left_ear_tip_y + 4), s_x(47), s_y(20), 1)
    fill_triangle(oled, s_x(79), s_y(20), s_x(right_ear_tip_x - 2), s_y(right_ear_tip_y + 4), s_x(89), s_y(21), 1)

    oled.line(s_x(52), s_y(22), s_x(76), s_y(22), 1)
    oled.line(s_x(35), s_y(25), s_x(32), s_y(63), 1)
    oled.line(s_x(93), s_y(25), s_x(96), s_y(63), 1)

    fill_triangle(oled, s_x(55), s_y(22), s_x(57), s_y(22), s_x(56), s_y(27), 1)
    fill_triangle(oled, s_x(60), s_y(22), s_x(62), s_y(22), s_x(61), s_y(29), 1)
    fill_triangle(oled, s_x(66), s_y(22), s_x(68), s_y(22), s_x(67), s_y(29), 1)
    fill_triangle(oled, s_x(71), s_y(22), s_x(73), s_y(22), s_x(72), s_y(27), 1)
    fill_triangle(oled, s_x(61), s_y(42), s_x(67), s_y(42), s_x(64), s_y(46), 1)

    eye_radius = int(4 * scale)
    fill_circle(oled, s_x(51), s_y(38), eye_radius, 1)
    fill_circle(oled, s_x(77), s_y(38), eye_radius, 1)

    if anger_level > 0.1:
        brow_offset = int(4 * (1.0 - anger_level))
        oled.line(s_x(45), s_y(32 + brow_offset), s_x(56), s_y(36 + brow_offset), 1)
        oled.line(s_x(83), s_y(32 + brow_offset), s_x(72), s_y(36 + brow_offset), 1)

    w_offset = int(4 * anger_level)
    oled.line(s_x(32), s_y(42), s_x(10), s_y(39 + w_offset), 1)
    oled.line(s_x(31), s_y(47), s_x(13), s_y(47), 1)
    oled.line(s_x(31), s_y(52), s_x(15), s_y(55 - w_offset), 1)
    oled.line(s_x(96), s_y(42), s_x(118), s_y(39 + w_offset), 1)
    oled.line(s_x(97), s_y(47), s_x(115), s_y(47), 1)
    oled.line(s_x(97), s_y(52), s_x(113), s_y(55 - w_offset), 1)

    if anger_level > 0.5:
        fill_triangle(oled, s_x(60), s_y(46), s_x(68), s_y(46), s_x(64), s_y(54), 1)
        oled.pixel(s_x(62), s_y(47), 0)
        oled.pixel(s_x(66), s_y(47), 0)
    else:
        oled.line(s_x(64), s_y(46), s_x(62), s_y(49), 1)
        oled.line(s_x(62), s_y(49), s_x(60), s_y(49), 1)
        oled.line(s_x(60), s_y(49), s_x(58), s_y(47), 1)
        oled.line(s_x(64), s_y(46), s_x(66), s_y(49), 1)
        oled.line(s_x(66), s_y(49), s_x(68), s_y(49), 1)
        oled.line(s_x(68), s_y(49), s_x(70), s_y(47), 1)


def draw_cat_paw(oled, px, py):
    fill_circle(oled, px, py, 6, 1)
    fill_circle(oled, px - 6, py + 2, 3, 1)
    fill_circle(oled, px - 3, py + 6, 3, 1)
    fill_circle(oled, px + 2, py + 6, 3, 1)
    fill_circle(oled, px + 6, py + 2, 3, 1)
    oled.line(px - 6, py + 3, px - 12, py + 9, 1)
    oled.line(px - 5, py + 3, px - 12, py + 9, 1)
    oled.line(px - 3, py + 7, px - 8, py + 15, 1)
    oled.line(px - 2, py + 7, px - 8, py + 15, 1)
    oled.line(px + 2, py + 7, px - 2, py + 15, 1)
    oled.line(px + 3, py + 7, px - 2, py + 15, 1)
    oled.line(px + 6, py + 3, px + 1, py + 10, 1)
    oled.line(px + 5, py + 3, px + 1, py + 10, 1)


def draw_scratch_marks(oled, stage=1, current_y=64):
    if stage >= 1:
        y_end = min(45, current_y)
        if y_end > 8:
            x_end = 25 - 15 * (y_end - 8) // 37
            oled.line(25, 8, x_end, y_end, 1)
            oled.line(26, 8, x_end + 1, y_end, 1)
    if stage >= 2:
        y_end = min(55, current_y)
        if y_end > 5:
            x_end = 65 - 17 * (y_end - 5) // 50
            oled.line(65, 5, x_end, y_end, 1)
            oled.line(66, 5, x_end + 1, y_end, 1)
    if stage >= 3:
        y_end = min(48, current_y)
        if y_end > 8:
            x_end = 105 - 17 * (y_end - 8) // 40
            oled.line(105, 8, x_end, y_end, 1)
            oled.line(106, 8, x_end + 1, y_end, 1)


def cat_action(action="blink", loops=3):
    oled = _ensure_oled()
    loops = max(1, int(loops))
    act = str(action or "blink").lower()

    if act == "wink":
        for _ in range(loops):
            draw_cat_face(oled, eye_state="open")
            oled.show()
            sleep_ms(600)
            draw_cat_face(oled, eye_state="wink")
            oled.show()
            sleep_ms(300)
            draw_cat_face(oled, eye_state="open")
            oled.show()
            sleep_ms(200)
    elif act == "whisker":
        twitches = [0, 2, 0, -2]
        for i in range(loops * 8):
            draw_cat_face(oled, whisker_twitch=twitches[i % 4])
            oled.show()
            sleep_ms(150)
    elif act == "meow":
        for _ in range(loops):
            draw_cat_face(oled, meow=True, whisker_twitch=2)
            oled.show()
            sleep_ms(500)
            draw_cat_face(oled, meow=False, whisker_twitch=0)
            oled.show()
            sleep_ms(400)
    elif act == "sleep":
        steps = loops * 22
        zs = [_SnoreGroup()]
        spawn_timer = 0
        phase = 0.0
        for _ in range(steps):
            oled.fill(0)
            breath_val = int(1.5 * (1 + math.sin(phase)))
            phase += 0.1
            draw_sleeping_cat(oled, breath_offset=breath_val)
            spawn_timer += 1
            if spawn_timer >= 25:
                zs.append(_SnoreGroup())
                spawn_timer = 0
            for g in zs:
                if g.active:
                    g.update()
                    draw_z(oled, int(g.x), int(g.y), 3)
                    if g.y - 5 >= 0:
                        draw_z(oled, int(g.x + 6), int(g.y - 5), 5)
                    if g.y - 11 >= 0:
                        draw_z(oled, int(g.x + 13), int(g.y - 11), 7)
            zs = [g for g in zs if g.active]
            oled.show()
            sleep_ms(90)
    elif act == "peek":
        for _ in range(loops):
            oled.fill(0)
            draw_sleeping_cat(oled, peek_eye=False)
            oled.show()
            sleep_ms(700)
            oled.fill(0)
            draw_sleeping_cat(oled, peek_eye=True)
            oled.show()
            sleep_ms(1100)
            oled.fill(0)
            draw_sleeping_cat(oled, peek_eye=False)
            oled.show()
            sleep_ms(500)
    elif act == "scratch":
        for _ in range(loops):
            for i in range(11):
                anger = i / 10.0
                head_shake = int(2 * math.sin(i * 1.5)) if anger > 0.6 else 0
                oled.fill(0)
                draw_scratching_cat(oled, anger_level=anger, offset_x=head_shake)
                oled.show()
                sleep_ms(90)
            for sc in (1.1, 1.25, 1.45):
                oled.fill(0)
                draw_scratching_cat(oled, anger_level=1.0, scale=sc)
                oled.show()
                sleep_ms(50)
            swipe_steps = [
                (105, 8, 3, 15),
                (85, 20, 3, 28),
                (65, 30, 3, 40),
                (45, 40, 3, 50),
                (25, 48, 3, 64),
            ]
            for idx, (px, py, stage, cur_y) in enumerate(swipe_steps):
                oled.fill(0)
                draw_scratching_cat(oled, anger_level=1.0, scale=1.2, offset_x=int(4 * math.sin(idx)), offset_y=8)
                draw_scratch_marks(oled, stage=stage, current_y=cur_y)
                draw_cat_paw(oled, px, py)
                if idx == 1:
                    oled.invert(True)
                elif idx == 2:
                    oled.invert(False)
                oled.show()
                sleep_ms(65)
            oled.invert(False)
            for _ in range(12):
                oled.fill(0)
                draw_scratch_marks(oled, stage=3)
                oled.show()
                sleep_ms(60)
    elif act == "look_around":
        for _ in range(loops):
            for d in ("center", "left", "center", "right"):
                draw_cat_face(oled, look=d)
                oled.show()
                sleep_ms(500)
    else:  # blink
        for _ in range(loops):
            draw_cat_face(oled, eye_state="open")
            oled.show()
            sleep_ms(800)
            draw_cat_face(oled, eye_state="blink")
            oled.show()
            sleep_ms(150)
            draw_cat_face(oled, eye_state="open")
            oled.show()
            sleep_ms(150)


# ------------------------------------------------------------
# Exact Tea & Weather Scenes (from imoji/Tea & imoji/cloudy weather)
# ------------------------------------------------------------
def draw_cup_and_saucer(oled):
    for y in range(50, 60):
        xs_left = 49 + 5 * (y - 50) // 9
        xs_right = 98 - 5 * (y - 50) // 9
        oled.pixel(xs_left, y, 1)
        oled.pixel(xs_right, y, 1)
    oled.hline(54, 59, 93 - 54 + 1, 1)
    oled.hline(49, 50, 98 - 49 + 1, 1)
    for y in range(26, 53):
        x_left = 52 if y < 28 else 52 + (y - 28) // 3
        x_right = 90 - 7 * (y - 26) // 26
        oled.pixel(x_left, y, 1)
        oled.pixel(x_right, y, 1)
    oled.hline(52, 26, 90 - 52 + 1, 1)
    oled.hline(60, 52, 83 - 60 + 1, 1)
    oled.line(89, 30, 98, 30, 1)
    oled.line(98, 30, 99, 41, 1)
    oled.line(99, 41, 96, 44, 1)
    oled.line(96, 44, 86, 46, 1)
    oled.line(89, 32, 96, 32, 1)
    oled.line(96, 32, 97, 39, 1)
    oled.line(97, 39, 94, 42, 1)
    oled.line(94, 42, 86, 44, 1)


def draw_tea_liquid(oled, y_level):
    if y_level > 50:
        return
    for y in range(y_level, 51):
        x_left = 52 if y < 28 else 52 + (y - 28) // 3
        x_right = 90 - 7 * (y - 26) // 26
        x_start = x_left + 2
        x_end = x_right - 2
        if x_end >= x_start:
            oled.hline(x_start, y, x_end - x_start + 1, 1)


def draw_steam(oled, phase):
    for y in range(11, 23):
        x = int(60 + 2.5 * math.sin(0.4 * y - phase))
        oled.pixel(x, y, 1)
        oled.pixel(x + 1, y, 1)
    for y in range(8, 23):
        x = int(71 + 3.0 * math.sin(0.4 * y - phase * 1.2))
        oled.pixel(x, y, 1)
        oled.pixel(x + 1, y, 1)
    for y in range(11, 23):
        x = int(82 + 2.5 * math.sin(0.4 * y - phase * 0.8))
        oled.pixel(x, y, 1)
        oled.pixel(x + 1, y, 1)


def draw_cloud(oled, cx, cy, scale=1.0, dark=False):
    r1 = int(6 * scale)
    r2 = int(9 * scale)
    r3 = int(7 * scale)
    fill_circle(oled, cx - int(10 * scale), cy, r1, 1)
    fill_circle(oled, cx, cy - int(3 * scale), r2, 1)
    fill_circle(oled, cx + int(10 * scale), cy, r3, 1)
    bottom_y = cy + int(4 * scale)
    width = int(24 * scale)
    oled.fill_rect(cx - width // 2, bottom_y, width, int(6 * scale), 1)
    if dark:
        fill_circle(oled, cx - int(10 * scale), cy, r1 - 2, 0)
        fill_circle(oled, cx, cy - int(3 * scale), r2 - 2, 0)
        fill_circle(oled, cx + int(10 * scale), cy, r3 - 2, 0)


def draw_sun(oled, sx, sy, r, phase=0.0):
    fill_circle(oled, sx, sy, r, 1)
    for i in range(8):
        angle = (i * 2 * math.pi / 8) + phase
        ray_len = r + 4 + int(2 * math.sin(phase * 4 + i))
        oled.line(
            int(sx + (r + 1) * math.cos(angle)),
            int(sy + (r + 1) * math.sin(angle)),
            int(sx + ray_len * math.cos(angle)),
            int(sy + ray_len * math.sin(angle)),
            1,
        )


def draw_lightning(oled, start_x, start_y):
    x1, y1 = start_x, start_y
    x2, y2 = x1 - 6, y1 + 10
    x3, y3 = x2 + 8, y2 + 4
    x4, y4 = x3 - 8, y3 + 12
    oled.line(x1, y1, x2, y2, 1)
    oled.line(x1 + 1, y1, x2 + 1, y2, 1)
    oled.line(x2, y2, x3, y3, 1)
    oled.line(x3, y3, x4, y4, 1)


def show_scene(scene="tea", duration=4):
    oled = _ensure_oled()
    duration = max(1, int(duration))
    sc = str(scene or "tea").lower()

    if sc == "windy":
        steps = int(duration * 1000 / 80)
        cloud1_x, cloud2_x, sun_phase = -30.0, 80.0, 0.0
        for _ in range(steps):
            oled.fill(0)
            draw_sun(oled, 95, 22, 9, phase=sun_phase)
            sun_phase += 0.05
            draw_cloud(oled, int(cloud1_x), 35, scale=1.2)
            cloud1_x = cloud1_x + 0.4 if cloud1_x <= 160 else -40
            draw_cloud(oled, int(cloud2_x), 24, scale=0.9)
            cloud2_x = cloud2_x - 0.8 if cloud2_x >= -40 else 160
            oled.hline(0, 60, 128, 1)
            oled.show()
            sleep_ms(80)
    elif sc == "rainy":
        steps = int(duration * 1000 / 60)
        drops = [[random.randint(0, 127), random.randint(4, 24), random.randint(3, 6), random.randint(2, 5)] for _ in range(18)]
        c1_x, c2_x, c3_x = 25.0, 70.0, 110.0
        for _ in range(steps):
            oled.fill(0)
            for d in drops:
                d[1] += d[2]
                if d[1] > 60:
                    d[0] = random.randint(0, 127)
                    d[1] = random.randint(4, 24)
                oled.line(d[0], d[1], d[0] - 1, d[1] + d[3], 1)
                if d[1] + d[3] >= 60:
                    oled.hline(d[0] - 2, 60, 4, 1)
            draw_cloud(oled, int(c1_x), 16, scale=1.0)
            draw_cloud(oled, int(c2_x), 12, scale=1.1)
            draw_cloud(oled, int(c3_x), 18, scale=0.85)
            c1_x = c1_x + 0.25 if c1_x < 150 else -30
            c2_x = c2_x + 0.2 if c2_x < 150 else -30
            c3_x = c3_x + 0.3 if c3_x < 150 else -30
            oled.hline(0, 60, 128, 1)
            oled.show()
            sleep_ms(60)
    elif sc == "thunderstorm":
        steps = int(duration * 1000 / 60)
        drops = [[random.randint(0, 127), random.randint(8, 28), random.randint(3, 6), random.randint(2, 5)] for _ in range(22)]
        c1_x, c2_x = 40.0, 90.0
        lt_timer, lt_active, lx = 0, False, 40
        for _ in range(steps):
            oled.fill(0)
            for d in drops:
                d[1] += d[2]
                if d[1] > 60:
                    d[0] = random.randint(0, 127)
                    d[1] = random.randint(8, 28)
                oled.line(d[0], d[1], d[0] - 2, d[1] + d[3], 1)
            draw_cloud(oled, int(c1_x), 18, scale=1.2, dark=True)
            draw_cloud(oled, int(c2_x), 15, scale=1.1, dark=True)
            c1_x = c1_x + 0.15 if c1_x < 150 else -40
            c2_x = c2_x + 0.12 if c2_x < 150 else -40
            lt_timer += 1
            if not lt_active and random.random() > 0.94 and lt_timer > 12:
                lt_active, lt_timer = True, 0
                lx = int(c1_x) if random.random() > 0.5 else int(c2_x)
            if lt_active:
                draw_lightning(oled, lx, 20)
                if lt_timer == 0:
                    oled.invert(True)
                elif lt_timer == 1:
                    oled.invert(False)
                elif lt_timer > 2:
                    lt_active = False
            oled.hline(0, 60, 128, 1)
            oled.show()
            sleep_ms(60)
        oled.invert(False)
    elif sc == "clear_sky":
        steps = int(duration * 1000 / 80)
        b1_x, b2_x, sun_phase = -10.0, -50.0, 0.0
        for i in range(steps):
            oled.fill(0)
            draw_sun(oled, 95, 22, 10, phase=sun_phase)
            sun_phase += 0.07
            for bx, by, f in ((int(b1_x), 15, (i // 3) % 2), (int(b2_x), 10, (i // 4) % 2)):
                if 0 <= bx < 128:
                    dy = -2 if f == 0 else 2
                    oled.line(bx, by, bx + 3, by + dy, 1)
                    oled.line(bx + 3, by + dy, bx + 6, by, 1)
            b1_x = b1_x + 1.5 if b1_x <= 140 else -15
            b2_x = b2_x + 1.0 if b2_x <= 140 else -15
            oled.hline(0, 60, 128, 1)
            oled.show()
            sleep_ms(80)
    elif sc == "pour_tea":
        for y_level in range(50, 32, -1):
            oled.fill(0)
            draw_cup_and_saucer(oled)
            if y_level > 33:
                oled.vline(70, 0, y_level - 1, 1)
                oled.vline(71, 0, y_level - 1, 1)
            draw_tea_liquid(oled, y_level)
            oled.show()
            sleep_ms(60)
    elif sc == "sip_tea":
        phase = 0.0
        for y_level in range(33, 51):
            oled.fill(0)
            draw_cup_and_saucer(oled)
            draw_tea_liquid(oled, y_level)
            if y_level < 46:
                y_start = 8 + (y_level - 33) // 2
                for y in range(y_start, 23):
                    x = int(71 + 2.0 * math.sin(0.4 * y - phase))
                    oled.pixel(x, y, 1)
            oled.show()
            phase += 0.3
            sleep_ms(100)
    else:  # tea (pour + steam)
        for y_level in range(50, 32, -1):
            oled.fill(0)
            draw_cup_and_saucer(oled)
            if y_level > 33:
                oled.vline(70, 0, y_level - 1, 1)
                oled.vline(71, 0, y_level - 1, 1)
            draw_tea_liquid(oled, y_level)
            oled.show()
            sleep_ms(45)
        steps = max(10, int(duration * 1000 / 90))
        phase = 0.0
        for _ in range(steps):
            oled.fill(0)
            draw_cup_and_saucer(oled)
            draw_tea_liquid(oled, 33)
            draw_steam(oled, phase)
            oled.show()
            phase += 0.25
            sleep_ms(90)


# ------------------------------------------------------------
# Exact Name Badge (from imoji/main.py) & Digital Pet Stats HUD
# ------------------------------------------------------------
def show_badge(header="** AIPL **", line1="Logic", line2="BOT"):
    oled = _ensure_oled()
    oled.fill(0)
    oled.text(str(header), 10, 0, 1)
    if _writer is not None:
        _writer.set_textpos(20, 15)
        _writer.printstring(str(line1))
        _writer.set_textpos(40, 40)
        _writer.printstring(str(line2))
    else:
        oled.text(str(line1), 16, 24, 1)
        oled.text(str(line2), 16, 42, 1)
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

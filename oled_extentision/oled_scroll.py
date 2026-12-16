# oled_scroll.py
import ssd1306
from time import sleep_ms
import framebuf

if not hasattr(ssd1306.SSD1306, 'scroll_text'):
    def _oled_scroll_text(self, text, direction='left', y=20, delay_ms=20, step=2):
        s = str(text)
        if not s:
            return
        w, h = len(s) * 8, 8
        t_buf = bytearray(w)
        fb = framebuf.FrameBuffer(t_buf, w, h, framebuf.MONO_VLSB)
        fb.fill(0)
        fb.text(s, 0, 0, 1)
        disp_w, disp_h = self.width, self.height
        row_y = max(0, min(disp_h - h, int(y)))
        if direction == 'left':
            for x in range(disp_w, -w, -step):
                self.fill_rect(0, row_y, disp_w, h, 0)
                self.blit(fb, x, row_y)
                self.show()
                sleep_ms(delay_ms)
            self.fill_rect(0, row_y, disp_w, h, 0)
            self.show()
        elif direction == 'right':
            for x in range(-w, disp_w, step):
                self.fill_rect(0, row_y, disp_w, h, 0)
                self.blit(fb, x, row_y)
                self.show()
                sleep_ms(delay_ms)
            self.fill_rect(0, row_y, disp_w, h, 0)
            self.show()
        elif direction == 'up':
            cx = max(0, (disp_w - w) // 2) if y == 0 else max(0, min(disp_w - 1, int(y)))
            cw = min(w, disp_w - cx)
            for cy in range(disp_h, -h, -step):
                if cw > 0:
                    self.fill_rect(cx, 0, cw, disp_h, 0)
                self.blit(fb, cx, cy)
                self.show()
                sleep_ms(delay_ms)
            if cw > 0:
                self.fill_rect(cx, 0, cw, disp_h, 0)
            self.show()
        elif direction == 'down':
            cx = max(0, (disp_w - w) // 2) if y == 0 else max(0, min(disp_w - 1, int(y)))
            cw = min(w, disp_w - cx)
            for cy in range(-h, disp_h, step):
                if cw > 0:
                    self.fill_rect(cx, 0, cw, disp_h, 0)
                self.blit(fb, cx, cy)
                self.show()
                sleep_ms(delay_ms)
            if cw > 0:
                self.fill_rect(cx, 0, cw, disp_h, 0)
            self.show()

    ssd1306.SSD1306.scroll_text = _oled_scroll_text


# 🌟 OLED SSD1306 microBlock Extension Documentation

Welcome! This document will guide you through using the **OLED SSD1306 Extension** for microBlock. 

---

## 🔌 1. Hardware Connection (Wiring)

To see things on your OLED screen, you need to connect it to your microcontroller board. We use the **I2C interface**, which only needs **4 wires**:

| OLED Pin | Board Pin Example (ESP32) | Description |
| :--- | :--- | :--- |
| **GND** | **GND** | Ground (Negative Power) |
| **VCC** | **3.3V** or **5V** | Power Supply |
| **SDA** | **Pin 8** | Data Line |
| **SCL** | **Pin 9** | Clock Line |

---

## 🧱 2. Extension Blocks Reference

Here are the blocks you can use in the **OLED** category:

### ⚙️ Initialization & Control

#### 1. **Initialize OLED**
* **Block:** `Initialize OLED width [128] height [64] I2C channel [0] SDA Pin [8] SCL Pin [9]`
* **What it does:** Sets up your OLED display and prepares the system.
* **MicroPython generated:**
  ```python
  from machine import Pin, I2C
  import ssd1306
  import freesans20
  from writer_minimal import Writer

  i2c = I2C(0, scl=Pin(9), sda=Pin(8), freq=400000)
  oled = ssd1306.SSD1306_I2C(128, 64, i2c)
  font_writer = Writer(oled, freesans20)
  ```

#### 2. **Clear Screen**
* **Block:** `OLED clear screen`
* **What it does:** Wipes out everything on the screen buffer (makes it all black). Note that you need to run **OLED update display** afterwards to show the empty screen.
* **MicroPython generated:**
  ```python
  oled.fill(0)
  ```

#### 3. **Fill Screen**
* **Block:** `OLED fill screen color [color]`
* **What it does:** Fills the entire screen with a solid color (`0` for black, `1` for white).
* **MicroPython generated:**
  ```python
  oled.fill(color)
  ```

#### 4. **Update Display**
* **Block:** `OLED update display`
* **What it does:** Sends your drawings from memory buffer onto the physical screen so you can see them!
* **MicroPython generated:**
  ```python
  oled.show()
  ```

---

### ✍️ Drawing Text & Fonts

#### 5. **Draw Standard Text**
* **Block:** `OLED draw text [text] at X [x] Y [y] color [color]`
* **What it does:** Draws simple, small text (8x8 pixels per character) at the given (X, Y) coordinate.
* **MicroPython generated:**
  ```python
  oled.text(str(text), x, y, color)
  ```

#### 6. **Draw Large Text (Beautiful Font)**
* **Block:** `OLED draw large text [text] at X [x] Y [y]`
* **What it does:** Draws premium, readable large characters (FreeSans 20px) using the `Writer` module.
* **MicroPython generated:**
  ```python
  font_writer.set_textpos(y, x)
  font_writer.printstring(str(text))
  ```

---

### 🎨 Drawing Shapes

#### 7. **Draw Pixel**
* **Block:** `OLED draw pixel at X [x] Y [y] color [color]`
* **What it does:** Lights up (or turns off) a single dot at (X, Y).
* **MicroPython generated:**
  ```python
  oled.pixel(x, y, color)
  ```

#### 8. **Draw Line**
* **Block:** `OLED draw line from X1 [x1] Y1 [y1] to X2 [x2] Y2 [y2] color [color]`
* **What it does:** Draws a straight line between two coordinate points.
* **MicroPython generated:**
  ```python
  oled.line(x1, y1, x2, y2, color)
  ```

#### 9. **Draw Rectangle**
* **Block:** `OLED draw rectangle [outline / filled] at X [x] Y [y] width [w] height [h] color [color]`
* **What it does:** Draws a rectangle outline or filled rectangle on the display.
* **MicroPython generated:**
  ```python
  oled.rect(x, y, w, h, color)  # for outline
  # OR
  oled.fill_rect(x, y, w, h, color)  # for filled
  ```

---

### 🌀 Advanced Display Settings

#### 10. **Set Contrast**
* **Block:** `OLED set contrast [contrast]`
* **What it does:** Changes display brightness. Contrast value ranges from `0` (dim/lowest) to `255` (brightest).
* **MicroPython generated:**
  ```python
  oled.contrast(contrast)
  ```

#### 11. **Invert Colors**
* **Block:** `OLED invert colors [invert]`
* **What it does:** Swaps black and white colors on screen (`1` for inverted, `0` for normal).
* **MicroPython generated:**
  ```python
  oled.invert(invert)
  ```

#### 12. **Scroll Text (Marquee Animation - Single Block!)**
* **Block:** `OLED scroll text [text] [scroll left / right / up / down] at Y [y] delay [delay] ms`
* **What it does:** Automatically animates text scrolling smoothly across the screen in the selected direction (`scroll left`, `scroll right`, `scroll up`, `scroll down`). Kids can scroll text using **only this single block** without needing variables, loops, clear screens, or multiple update steps!
* **MicroPython generated:**
  ```python
  oled.scroll_text(str("Welcome Mansi"), 'left', y=40, delay_ms=20)
  ```

#### 13. **Scroll Display with Direction**
* **Block:** `OLED scroll display [scroll left / right / up / down] by [step] pixels`
* **What it does:** Shifts the entire OLED display contents in the chosen direction by the specified number of pixels. Replaces manual coordinate calculations.
* **MicroPython generated:**
  ```python
  oled.scroll(-1, 0)  # for scroll left by 1 pixel
  ```

#### 14. **Raw Scroll Screen Buffer**
* **Block:** `OLED scroll by X [x] Y [y]`
* **What it does:** Low-level shift of screen buffer horizontally by X pixels and vertically by Y pixels.
* **MicroPython generated:**
  ```python
  oled.scroll(x, y)
  ```

---

## 🏛️ 3. SOLID Software Design Principles

This extension has been built with clean code architecture following **SOLID principles**:

1. **Single Responsibility Principle (SRP):**
   * The Blockly blocks are defined in a clean, visual-only Javascript configuration (`oled.js`).
   * The Python library modules are split into:
     * `ssd1306.py` - Deals only with sending raw command data to the SSD1306 chip.
     * `freesans20.py` - Stores only the character coordinate maps (glyphs) for the FreeSans font.
     * `writer_minimal.py` - Focuses strictly on layout drawing (rows, columns, scrolling, and pixel blitting).

2. **Open/Closed Principle (OCP):**
   * The extension layout is open for extension but closed for modification. If you want to add more fonts in the future, you simply add a new font file generated by `font-to-py` (like `arial15.py`) and import it without changing `writer_minimal.py`.

3. **Liskov Substitution Principle (LSP):**
   * Class `SSD1306_I2C` extends base class `SSD1306`. Any method expecting a base `SSD1306` display can take an `SSD1306_I2C` or `SSD1306_SPI` display without breaking.

4. **Interface Segregation Principle (ISP):**
   * Users do not need to deal with SPI pins or configurations if they are using I2C. The initialization block is clean and exposes only I2C pins.

5. **Dependency Inversion Principle (DIP):**
   * The `Writer` class does not depend directly on the concrete `SSD1306_I2C` driver. Instead, it depends on the standard MicroPython `FrameBuffer` interface. This means the `Writer` can run on *any* display device (e.g., LCD, e-paper, different OLED drivers) that implements standard `FrameBuffer` methods (`width`, `height`, `scroll`, `blit`).

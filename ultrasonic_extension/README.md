# 🔊 Ultrasonic Sensor Extension — HC-SR04

> **बच्चों के लिए Ultrasonic Sensor Extension!**  
> यह extension microBlock IDE में HC-SR04 sensor को आसान drag-and-drop blocks से use करने देती है।

---

## 📦 Installation — कैसे Install करें?

1. **microBlock IDE खोलें** (browser में)
2. **File Explorer** icon पर click करें (bottom bar में)
3. **Extension** section में **Import** (📥) button दबाएं
4. **`ultrasonic_sensor.zip`** file select करें
5. IDE अपने आप Extension category में **Ultrasonic Sensor** दिखाएगा! ✅

---

## 🧱 Available Blocks — कौन से Blocks हैं?

| Block | काम क्या करता है |
|-------|-----------------|
| 🔧 **Ultrasonic Setup** `TRIG=2 ECHO=3` | Sensor के pins set करें — program की शुरुआत में एक बार लगाएं |
| 📏 **distance (cm)** | दूरी centimeter में पढ़ें (value block) |
| 📏 **distance (inch)** | दूरी inch में पढ़ें (value block) |
| ⚠️ **object closer than X cm?** | क्या कोई चीज़ X cm से करीब है? (true/false) |
| 🟢 **object farther than X cm?** | क्या कोई चीज़ X cm से दूर है? (true/false) |
| 🖨️ **Print distance to serial** | दूरी Serial Monitor में print करें |
| ⏳ **Wait until closer than X cm** | रुको जब तक कोई चीज़ X cm के अंदर न आए |
| ⏳ **Wait until farther than X cm** | रुको जब तक कोई चीज़ X cm से दूर न हो जाए |

---

## 🔌 Wiring — HC-SR04 को कैसे जोड़ें?

```
HC-SR04 Pin  →  Microcontroller Pin
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VCC          →  3.3V या 5V
GND          →  GND
TRIG         →  Pin 2  (बदल सकते हैं Setup block में)
ECHO         →  Pin 3  (बदल सकते हैं Setup block में)
```

---

## 💡 Example — Simple Distance Reader

```
🔧 Ultrasonic Setup  TRIG=2  ECHO=3
🔁 forever
│   🖨️ Print distance to serial
│   ⏱️ wait 200 ms
```

Generated Python Code:
```python
from machine import Pin, time_pulse_us
import time

_TRIG = Pin(2, Pin.OUT)
_ECHO = Pin(3, Pin.IN)

def _ultrasonic_read_cm():
    _TRIG.value(0)
    time.sleep_us(2)
    _TRIG.value(1)
    time.sleep_us(10)
    _TRIG.value(0)
    _dur = time_pulse_us(_ECHO, 1, 30000)
    if _dur < 0:
        return -1
    return (_dur * 0.0343) / 2

while True:
    print("Distance: {:.1f} cm".format(_ultrasonic_read_cm()))
    time.sleep_ms(200)
```

---

## 🚗 Example — Obstacle Detector (Obstacle रोकने वाला)

```
🔧 Ultrasonic Setup  TRIG=2  ECHO=3
🔁 forever
│   if ⚠️ object closer than 15 cm?
│   │   💡 LED ON  (या Buzzer ON)
│   else
│       💡 LED OFF
│   ⏱️ wait 100 ms
```

---

## 📁 File Structure

```
ultrasonic_extension/
├── extension.js          ← Extension info & block list
├── icon.png              ← Extension icon (SVG)
├── blocks/
│   └── ultrasonic.js     ← Block definitions + Python generators
└── ultrasonic_sensor.zip ← Import करने के लिए ZIP file
```

---

*Made with ❤️ for kids learning robotics with microBlock IDE*


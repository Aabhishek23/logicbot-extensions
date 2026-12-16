# 🌡️ DHT11 Sensor Extension for microBlock IDE

> **MicroPython DHT11 Temperature & Humidity Sensor Extension for microBlock IDE!**  
> Easily measure ambient temperature (°C & °F), relative humidity (%), calculate Heat Index ("Feels Like"), and automate climate control using drag-and-drop blocks.  
> Includes disconnection & error protection: returns `-999` and displays error notices if disconnected.

---

## 📦 How to Install / Update in microBlock IDE

1. **Open microBlock IDE** in your browser (`http://localhost:8888`).
2. Click on the **File Explorer** icon (`📁`) in the bottom navigation bar.
3. In the **Extension** section, click the **Import** button (`📥`).
4. Select the **`dht11_extension.zip`** file (located inside `dht11_extension/` or root folder).
5. The **DHT11** category will immediately appear in your block toolbox! 🎉

---

## 🧱 Available Blocks

| Block | Type | Description | Disconnected / Error Behavior |
|---|---|---|---|
| 🔧 **DHT11 Setup DATA Pin `[4]`** | Statement | Initializes DHT11 on the selected GPIO pin. Place once at the start. | — |
| 🔌 **DHT11 is connected?** | Reporter (Boolean) | Returns `True` if sensor is connected and responding, `False` if disconnected. | Returns `False` |
| 🌡️ **DHT11 temperature (°C)** | Reporter (Number) | Returns ambient temperature in degrees Celsius (0°C – 50°C). | Returns unique error code **`-999`** |
| 🌡️ **DHT11 temperature (°F)** | Reporter (Number) | Returns ambient temperature in degrees Fahrenheit (32°F – 122°F). | Returns unique error code **`-999`** |
| 💧 **DHT11 humidity (%)** | Reporter (Number) | Returns relative humidity percentage (20% – 90% RH). | Returns unique error code **`-999`** |
| 🔥 **DHT11 heat index (°C)** | Reporter (Number) | Calculates perceived "Feels Like" temperature from temp and humidity. | Returns unique error code **`-999`** |
| 🌡️ **DHT11 temperature > `[30]` °C?** | Boolean | Checks if temperature is strictly above the threshold. | Returns `False` |
| ❄️ **DHT11 temperature < `[18]` °C?** | Boolean | Checks if temperature is strictly below the threshold. | Returns `False` |
| 💧 **DHT11 humidity > `[70]` %?** | Boolean | Checks if humidity is strictly above the threshold percentage. | Returns `False` |
| 😊 **DHT11 is comfortable?** | Boolean | Returns `True` if temp is 20–26°C and humidity is 30–60%. | Returns `False` |
| 🖨️ **Print DHT11 readings to serial** | Statement | Outputs formatted readings to Serial (`Temp: 25.0 C \| Humidity: 59.0%`). | Outputs **`DHT11 -> Error: Sensor disconnected (-999)`** |
| ⏳ **Wait until DHT11 temp > `[30]` °C** | Statement | Pauses execution until temperature rises above threshold. | Stays waiting |
| ⏳ **Wait until DHT11 humidity > `[70]` %** | Statement | Pauses execution until humidity rises above threshold. | Stays waiting |

---

## 🔌 Wiring & Pin Connections

### 3-Pin DHT11 Module (Most Common)
```
DHT11 Module       ESP32 / LBotmini2      Raspberry Pi Pico
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VCC (+)        →   3.3V / 5V              3.3V (Pin 36)
DATA (OUT / S) →   GPIO 3 / GPIO 4        GP4  (Pin 6)
GND (-)        →   GND                    GND  (Pin 38)
```

> **Note:** If you are using the bare 4-pin DHT11 sensor (without a breakout board), connect a **4.7kΩ to 10kΩ pull-up resistor** between `VCC` and `DATA`. Pin 3 on a 4-pin sensor is Not Connected (NC).

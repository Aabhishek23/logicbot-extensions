# dht11.py - MicroPython DHT11 Sensor Driver for microBlock IDE
# Pure ASCII implementation to ensure seamless serial upload on all boards
import time
from machine import Pin

try:
    import dht
except ImportError:
    dht = None


class DHT11:
    """
    Robust DHT11 temperature and humidity driver for MicroPython.
    Includes rate-limiting cache (1000ms) to prevent hardware read collisions.
    Returns -999 and outputs error messages when disconnected.
    """

    def __init__(self, pin, cache_ms=1000):
        self._pin_num = pin
        self._cache_ms = cache_ms
        self._last_read_ms = 0
        self._last_attempt_ms = 0
        self._temp_c = -999.0
        self._humidity = -999.0
        self._last_success = False

        if dht is not None:
            self._sensor = dht.DHT11(Pin(pin, Pin.IN, Pin.PULL_UP))
        else:
            self._sensor = None

    def _read_raw(self):
        now = time.ticks_ms()

        # If last read was successful and within cache window, reuse cached values
        if self._last_success and time.ticks_diff(now, self._last_read_ms) < self._cache_ms:
            return True

        # If sensor is disconnected / failed, avoid rapid repeated timeouts (< 500ms)
        if not self._last_success and self._last_attempt_ms != 0 and time.ticks_diff(now, self._last_attempt_ms) < 500:
            return False

        self._last_attempt_ms = now

        # 1. Native MicroPython dht module
        if self._sensor is not None:
            try:
                self._sensor.measure()
                self._temp_c = float(self._sensor.temperature())
                self._humidity = float(self._sensor.humidity())
                self._last_read_ms = time.ticks_ms()
                self._last_success = True
                return True
            except Exception:
                time.sleep_ms(50)
                try:
                    self._sensor.measure()
                    self._temp_c = float(self._sensor.temperature())
                    self._humidity = float(self._sensor.humidity())
                    self._last_read_ms = time.ticks_ms()
                    self._last_success = True
                    return True
                except Exception:
                    pass

        # 2. Pure Python bitbang fallback if native dht module not available or failed
        try:
            temp, hum = self._bitbang_read()
            if temp is not None:
                self._temp_c = float(temp)
                self._humidity = float(hum)
                self._last_read_ms = time.ticks_ms()
                self._last_success = True
                return True
        except Exception:
            pass

        # Disconnected or read failure: invalidate cache and set error values
        self._last_success = False
        self._temp_c = -999.0
        self._humidity = -999.0
        return False

    def _bitbang_read(self):
        from machine import time_pulse_us
        pin = Pin(self._pin_num, Pin.OUT)
        # Send start pulse
        pin.value(0)
        time.sleep_ms(20)
        pin.value(1)
        time.sleep_us(30)
        pin.init(Pin.IN, Pin.PULL_UP)

        # Wait for sensor handshake (80us LOW + 80us HIGH)
        if time_pulse_us(pin, 0, 100) < 0:
            return None, None
        if time_pulse_us(pin, 1, 100) < 0:
            return None, None

        # Read 40 bits
        bits = []
        for _ in range(40):
            low_us = time_pulse_us(pin, 0, 100)
            if low_us < 0:
                return None, None
            high_us = time_pulse_us(pin, 1, 100)
            if high_us < 0:
                return None, None
            bits.append(1 if high_us > 45 else 0)

        # Convert to 5 bytes
        bytes_data = [0, 0, 0, 0, 0]
        for i in range(40):
            bytes_data[i // 8] = (bytes_data[i // 8] << 1) | bits[i]

        # Verify checksum
        checksum = (bytes_data[0] + bytes_data[1] + bytes_data[2] + bytes_data[3]) & 0xFF
        if bytes_data[4] == checksum:
            humidity = bytes_data[0] + (bytes_data[1] * 0.1)
            temp = bytes_data[2] + (bytes_data[3] * 0.1)
            return temp, humidity

        return None, None

    def measure(self):
        """Force a fresh measurement attempt."""
        self._last_read_ms = 0
        self._last_attempt_ms = 0
        return self._read_raw()

    def is_connected(self):
        """Return True if sensor is connected and responding, False otherwise."""
        return self._read_raw()

    def temperature(self):
        """Return ambient temperature in degrees Celsius (C), or -999 on error/disconnected."""
        if not self._read_raw() or not self._last_success:
            return -999
        return round(self._temp_c, 1)

    def temperature_f(self):
        """Return ambient temperature in degrees Fahrenheit (F), or -999 on error/disconnected."""
        c = self.temperature()
        if c == -999:
            return -999
        return round((c * 9.0 / 5.0) + 32.0, 1)

    def humidity(self):
        """Return relative humidity in percentage (%), or -999 on error/disconnected."""
        if not self._read_raw() or not self._last_success:
            return -999
        return round(self._humidity, 1)

    def heat_index(self):
        """Calculate perceived Heat Index / Feels Like temperature in C, or -999 on error."""
        t = self.temperature()
        h = self.humidity()
        if t == -999 or h == -999:
            return -999
        if t < 26.0:
            return t
        tf = (t * 9.0 / 5.0) + 32.0
        hi_f = (-42.379 +
                2.04901523 * tf +
                10.14333127 * h -
                0.22475541 * tf * h -
                0.00683783 * tf * tf -
                0.05481717 * h * h +
                0.00122874 * tf * tf * h +
                0.00085282 * tf * h * h -
                0.00000199 * tf * tf * h * h)
        hi_c = (hi_f - 32.0) * 5.0 / 9.0
        return round(hi_c, 1)

    def is_temp_greater_than(self, threshold):
        """Return True if temperature is greater than threshold in C."""
        t = self.temperature()
        if t == -999:
            return False
        return t > threshold

    def is_temp_less_than(self, threshold):
        """Return True if temperature is less than threshold in C."""
        t = self.temperature()
        if t == -999:
            return False
        return t < threshold

    def is_humidity_greater_than(self, threshold):
        """Return True if humidity is greater than threshold in %."""
        h = self.humidity()
        if h == -999:
            return False
        return h > threshold

    def is_comfortable(self):
        """Return True if temp is 20-26 C and humidity is 30-60%."""
        t = self.temperature()
        h = self.humidity()
        if t == -999 or h == -999:
            return False
        return (20.0 <= t <= 26.0) and (30.0 <= h <= 60.0)

    def print_readings(self):
        """Print temperature and humidity to serial console, or error if disconnected."""
        if not self._read_raw() or not self._last_success:
            print("DHT11 -> Error: Sensor disconnected (-999)")
            return
        t = round(self._temp_c, 1)
        h = round(self._humidity, 1)
        print("DHT11 -> Temp: " + str(t) + " C | Humidity: " + str(h) + "%")

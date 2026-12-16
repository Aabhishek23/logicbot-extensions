"""
ultrasonic.py — MicroPython HC-SR04 Ultrasonic Sensor Driver
============================================================
Usage:
    from ultrasonic import Ultrasonic
    sensor = Ultrasonic(2, 3)          # trig=2, echo=3
    print(sensor.read_cm())
    print(sensor.read_inch())
    print(sensor.is_closer_than(20))
    print(sensor.is_farther_than(30))
"""

from machine import Pin, time_pulse_us
import time


class Ultrasonic:
    """
    Driver for HC-SR04 / HC-SR04+ ultrasonic distance sensor.

    Parameters
    ----------
    trig_pin   : int   GPIO pin number connected to TRIG
    echo_pin   : int   GPIO pin number connected to ECHO
    timeout_us : int   Maximum pulse wait time in microseconds (default 30000 ≈ 5 m)
    """

    def __init__(self, trig_pin, echo_pin, timeout_us=30000):
        self._trig = Pin(trig_pin, Pin.OUT)
        self._echo = Pin(echo_pin, Pin.IN)
        self._timeout = timeout_us
        self._trig.value(0)          # make sure TRIG starts LOW

    # ------------------------------------------------------------------
    # Private helper
    # ------------------------------------------------------------------
    def _pulse_us(self):
        """Fire a 10-µs TRIG pulse and return the ECHO pulse width in µs.
        Returns -1 on timeout or error."""
        trig = self._trig
        trig.value(0)
        time.sleep_us(2)
        trig.value(1)
        time.sleep_us(10)
        trig.value(0)
        dur = time_pulse_us(self._echo, 1, self._timeout)
        return dur          # negative on timeout

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------
    def read_cm(self):
        """Return distance in centimetres (float), or -1 on error."""
        dur = self._pulse_us()
        if dur < 0:
            return -1
        return round((dur * 0.0343) / 2, 2)

    def read_inch(self):
        """Return distance in inches (float), or -1 on error."""
        cm = self.read_cm()
        if cm < 0:
            return -1
        return round(cm / 2.54, 2)

    def is_closer_than(self, cm):
        """Return True if a valid reading is strictly less than *cm*."""
        dist = self.read_cm()
        return 0 < dist < cm       # -1 (error) → False

    def is_farther_than(self, cm):
        """Return True if a valid reading is greater than or equal to *cm*."""
        dist = self.read_cm()
        return dist >= cm and dist >= 0   # -1 (error) → False

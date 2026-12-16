"""
ble_uart.py - MicroPython BLE Nordic UART Service (NUS) Driver
==============================================================
For ESP32 / ESP32-C3 / LogicBoard with microBlock-IDE.

Usage:
    from ble_uart import BLEUART
    _ble = BLEUART()
    _ble.start("LogicBot")
"""

import bluetooth
import micropython
import struct


class BLEUART:
    def __init__(self):
        self._ble = None
        self._conns = set()
        self._rx_buf = bytearray()
        self._msg_queue = []
        self._pending_cmds = []
        self._cmd_cbs = {}
        self._msg_cbs = []
        self._key_cbs = {}
        self._conn_cbs = {True: [], False: []}
        self.values = {}
        self.last_msg = ""
        self.connected = False
        self._name = "LogicBot"
        self._tx_handle = None
        self._rx_handle = None

    def _adv_payload(self, services=None, name=None):
        payload = bytearray()

        def _append(adv_type, value):
            payload.extend(struct.pack("BB", len(value) + 1, adv_type) + value)

        if services is not None:
            _append(0x01, struct.pack("B", 0x06))
            for uuid in services:
                b = bytes(uuid)
                _append(0x07 if len(b) == 16 else 0x03, b)
        if name is not None:
            _append(0x09, name.encode("utf-8")[:29])
        return payload

    def start(self, name="LogicBot"):
        self._name = str(name)
        self._ble = bluetooth.BLE()
        self._ble.active(True)
        try:
            self._ble.config(addr_mode=1)
        except Exception:
            pass
        svc_uuid = bluetooth.UUID("6e400001-b5a3-f393-e0a9-e50e24dcca9e")
        rx_uuid = bluetooth.UUID("6e400002-b5a3-f393-e0a9-e50e24dcca9e")
        tx_uuid = bluetooth.UUID("6e400003-b5a3-f393-e0a9-e50e24dcca9e")
        tx_char = (tx_uuid, bluetooth.FLAG_NOTIFY)
        rx_char = (rx_uuid, bluetooth.FLAG_WRITE | bluetooth.FLAG_WRITE_NO_RESPONSE)
        ((self._tx_handle, self._rx_handle),) = self._ble.gatts_register_services(
            ((svc_uuid, (tx_char, rx_char)),)
        )
        self._ble.gatts_set_buffer(self._rx_handle, 100, True)
        self._ble.gatts_set_buffer(self._tx_handle, 100, True)
        self._ble.irq(self._irq)
        self._adv = self._adv_payload(services=[svc_uuid])
        self._resp = self._adv_payload(name=self._name)
        self._advertise()
        print("BLE Ready:", self._name)

    def _advertise(self):
        if self._ble:
            self._ble.gap_advertise(100000, adv_data=self._adv, resp_data=self._resp)

    def _irq(self, event, data):
        if event == 1:
            conn_handle, _, _ = data
            self._conns.add(conn_handle)
            self.connected = True
            try:
                micropython.schedule(self._run_conn_cbs, 1)
            except Exception:
                pass
        elif event == 2:
            conn_handle, _, _ = data
            self._conns.discard(conn_handle)
            self.connected = len(self._conns) > 0
            self._advertise()
            try:
                micropython.schedule(self._run_conn_cbs, 0)
            except Exception:
                pass
        elif event == 3:
            _, value_handle = data
            if value_handle == self._rx_handle:
                chunk = self._ble.gatts_read(self._rx_handle)
                if not chunk:
                    return
                self._rx_buf.extend(chunk)
                if b"\n" in self._rx_buf or b"\r" in self._rx_buf:
                    parts = bytes(self._rx_buf).replace(b"\r", b"\n").split(b"\n")
                    self._rx_buf = bytearray(parts[-1])
                    for raw in parts[:-1]:
                        msg = raw.decode("utf-8", "ignore").strip()
                        if msg:
                            self._msg_queue.append(msg)
                elif len(chunk) < 20:
                    msg = bytes(self._rx_buf).decode("utf-8", "ignore").strip()
                    self._rx_buf = bytearray()
                    if msg:
                        self._msg_queue.append(msg)
                if self._msg_queue:
                    try:
                        micropython.schedule(self._process_queue, 0)
                    except Exception:
                        pass

    def _run_conn_cbs(self, state):
        for cb in self._conn_cbs.get(bool(state), []):
            cb()

    def _parse_val(self, v):
        try:
            return int(v)
        except ValueError:
            try:
                return float(v)
            except ValueError:
                return v

    def _process_queue(self, _):
        while self._msg_queue:
            msg = self._msg_queue.pop(0)
            self.last_msg = msg
            self._pending_cmds.append(msg)
            if len(self._pending_cmds) > 20:
                self._pending_cmds.pop(0)
            for cb in self._msg_cbs:
                cb()
            for cb in self._cmd_cbs.get(msg, []):
                cb()
            if ":" in msg:
                k, v = msg.split(":", 1)
                k = k.strip()
                self.values[k] = self._parse_val(v.strip())
                for cb in self._key_cbs.get(k, []):
                    cb()

    def on_cmd(self, cmd, cb):
        self._cmd_cbs.setdefault(str(cmd), []).append(cb)

    def on_msg(self, cb):
        self._msg_cbs.append(cb)

    def on_key(self, key, cb):
        self._key_cbs.setdefault(str(key), []).append(cb)

    def on_conn(self, is_connected, cb):
        self._conn_cbs[bool(is_connected)].append(cb)

    def check_cmd(self, cmd):
        target = str(cmd)
        if target in self._pending_cmds:
            self._pending_cmds.remove(target)
            return True
        return False

    def get_val(self, key, default=0):
        return self.values.get(str(key), default)

    def send(self, text):
        if not self._ble or not self._conns:
            return
        payload = (str(text) + "\n").encode("utf-8")
        for conn in list(self._conns):
            try:
                for i in range(0, len(payload), 20):
                    self._ble.gatts_notify(conn, self._tx_handle, payload[i:i + 20])
            except Exception:
                pass

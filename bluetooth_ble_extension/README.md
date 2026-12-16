# Bluetooth (BLE) Extension for microBlock-IDE

Adds a **Bluetooth** category with 10 MicroPython BLE blocks using the **Nordic UART Service (NUS)** (`6e400001-b5a3-f393-e0a9-e50e24dcca9e`).

## How to Install in microBlock-IDE
1. Open microBlock-IDE → click **File Explorer** → click **Import Extension**.
2. Select `bluetooth_ble_extension.zip`.
3. The **Bluetooth** category will appear in the toolbox immediately!

## Included Blocks
- **Setup:** `start Bluetooth as ["LogicBot"]`
- **Events (Non-Blocking):** `when Bluetooth command ["LED"] received`, `when Bluetooth key ["SPEED"] received`, `when Bluetooth [connected / disconnected]`
- **Polling & Read:** `Bluetooth command ["FWD"] received?`, `Bluetooth value of ["SPEED"]`, `last Bluetooth message`, `is Bluetooth connected?`
- **Send Telemetry:** `Bluetooth send key ["TEMP"] value [28]`, `Bluetooth send text ["Hello"]`

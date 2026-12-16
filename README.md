# LogicBot / microBlock-IDE Extensions

Public extension repository for **microBlock-IDE / LogicBlocks IDE**.

## Included Extensions
- **dht11_extension** — DHT11 Temperature & Humidity Sensor
- **ultrasonic_extension** — Ultrasonic Distance Sensor
- **bluetooth_ble_extension** — Bluetooth Low Energy (BLE)
- **oled** — OLED Display
- **tictactoe_extension** — Tic-Tac-Toe Dashboard & Blocks

## How Developers Add a New Extension
1. Create a folder (e.g. `my_sensor_extension/`) with:
   - `extension.js` (metadata & block list)
   - `blocks/` (Blockly block definitions & Python generators `.js`)
   - `modules/` (optional MicroPython library `.py` files)
   - `icon.png` or `icon.svg`
   *(Or upload an extension `.zip` package directly to the repo root.)*
2. Push to the `main` branch.
3. Open **Extensions** in microBlock-IDE and click **Refresh** — the new extension appears automatically and can be installed onto the local PC.

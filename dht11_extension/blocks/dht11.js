// ============================================================
//  DHT11 Temperature & Humidity Sensor Extension — Blocks & Generators
//  For MicroPython with microBlock IDE
//  Code target: from dht11 import DHT11; dht_sensor = DHT11(pin)
// ============================================================

Blockly.defineBlocksWithJsonArray([

    // ── Block 1: Setup / Initialize DHT11 sensor ───────────────────
    {
        "type": "dht11_setup",
        "message0": "🔧 DHT11 Setup  DATA Pin %1",
        "args0": [
            {
                "type": "field_number",
                "name": "pin",
                "value": 4,
                "min": 0,
                "max": 40,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#028090",
        "tooltip": "Set the GPIO pin connected to the DHT11 sensor's DATA/OUT pin. Place at the beginning of your program.",
        "helpUrl": ""
    },

    // ── Block 2: Sensor Connected check ────────────────────────────
    {
        "type": "dht11_is_connected",
        "message0": "🔌 DHT11 is connected?",
        "output": "Boolean",
        "colour": "#028090",
        "tooltip": "Returns True if DHT11 sensor is connected and responding, False if disconnected.",
        "helpUrl": ""
    },

    // ── Block 3: Read Temperature in Celsius (°C) ──────────────────
    {
        "type": "dht11_read_temperature",
        "message0": "🌡️ DHT11 temperature (°C)",
        "output": "Number",
        "colour": "#028090",
        "tooltip": "Reads ambient temperature from DHT11 in degrees Celsius (°C). Returns -999 if disconnected.",
        "helpUrl": ""
    },

    // ── Block 4: Read Temperature in Fahrenheit (°F) ───────────────
    {
        "type": "dht11_read_temperature_f",
        "message0": "🌡️ DHT11 temperature (°F)",
        "output": "Number",
        "colour": "#028090",
        "tooltip": "Reads ambient temperature from DHT11 converted to degrees Fahrenheit (°F). Returns -999 if disconnected.",
        "helpUrl": ""
    },

    // ── Block 5: Read Relative Humidity (%) ────────────────────────
    {
        "type": "dht11_read_humidity",
        "message0": "💧 DHT11 humidity (%)",
        "output": "Number",
        "colour": "#028090",
        "tooltip": "Reads relative humidity percentage from DHT11. Returns -999 if disconnected.",
        "helpUrl": ""
    },

    // ── Block 6: Read Heat Index / "Feels Like" (°C) ───────────────
    {
        "type": "dht11_read_heat_index",
        "message0": "🔥 DHT11 heat index (°C)",
        "output": "Number",
        "colour": "#028090",
        "tooltip": "Calculates the perceived 'Feels Like' temperature (°C) combining current temperature and humidity. Returns -999 if disconnected.",
        "helpUrl": ""
    },

    // ── Block 7: Temperature > threshold condition ─────────────────
    {
        "type": "dht11_temp_greater_than",
        "message0": "🌡️ DHT11 temperature > %1 °C?",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 30,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "output": "Boolean",
        "colour": "#028090",
        "tooltip": "Returns True if current temperature is strictly greater than the threshold in °C (returns False if disconnected).",
        "helpUrl": ""
    },

    // ── Block 8: Temperature < threshold condition ─────────────────
    {
        "type": "dht11_temp_less_than",
        "message0": "❄️ DHT11 temperature < %1 °C?",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 18,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "output": "Boolean",
        "colour": "#028090",
        "tooltip": "Returns True if current temperature is strictly less than the threshold in °C (returns False if disconnected).",
        "helpUrl": ""
    },

    // ── Block 9: Humidity > threshold condition ────────────────────
    {
        "type": "dht11_humidity_greater_than",
        "message0": "💧 DHT11 humidity > %1 %?",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 70,
                "min": 0,
                "max": 100,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "output": "Boolean",
        "colour": "#028090",
        "tooltip": "Returns True if relative humidity is strictly greater than the threshold percentage (returns False if disconnected).",
        "helpUrl": ""
    },

    // ── Block 10: Is Comfortable condition ─────────────────────────
    {
        "type": "dht11_is_comfortable",
        "message0": "😊 DHT11 is comfortable? (20-26°C & 30-60%)",
        "output": "Boolean",
        "colour": "#028090",
        "tooltip": "Returns True if environment is within standard human comfort range: 20°C to 26°C and 30% to 60% relative humidity (returns False if disconnected).",
        "helpUrl": ""
    },

    // ── Block 11: Print readings to serial ─────────────────────────
    {
        "type": "dht11_print_readings",
        "message0": "🖨️ Print DHT11 readings to serial",
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#028090",
        "tooltip": "Reads and prints formatted Temperature and Humidity to Serial Monitor, or shows Error (-999) if disconnected.",
        "helpUrl": ""
    },

    // ── Block 12: Wait until temperature > threshold ───────────────
    {
        "type": "dht11_wait_until_temp_greater",
        "message0": "⏳ Wait until DHT11 temp > %1 °C",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 30,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#028090",
        "tooltip": "Pauses execution until temperature rises above the threshold value.",
        "helpUrl": ""
    },

    // ── Block 13: Wait until humidity > threshold ──────────────────
    {
        "type": "dht11_wait_until_humidity_greater",
        "message0": "⏳ Wait until DHT11 humidity > %1 %",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 70,
                "min": 0,
                "max": 100,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#028090",
        "tooltip": "Pauses execution until relative humidity rises above the threshold percentage.",
        "helpUrl": ""
    }

]);

// ============================================================
//  Guard Helper — fallback if setup block is omitted
// ============================================================
window._dht11SetupUsed = false;

window._dht11Guard = function () {
    if (!window._dht11SetupUsed) {
        Blockly.Python.definitions_['dht11_warning'] =
            '# ⚠️ WARNING: "DHT11 Setup" block not placed!\n' +
            '# Using default pin 4.\n' +
            '# Add "DHT11 Setup" block at start of program.';
        Blockly.Python.definitions_['dht11_import'] =
            'from dht11 import DHT11';
        Blockly.Python.definitions_['dht11_sensor'] =
            'dht_sensor = DHT11(4)  # default pin 4';
    }
};

// ============================================================
//  Python Code Generators
// ============================================================

/**
 * Block 1 — dht11_setup
 */
Blockly.Python.forBlock['dht11_setup'] = function (block) {
    var pin = block.getFieldValue('pin') || '4';
    window._dht11SetupUsed = true;

    Blockly.Python.definitions_['dht11_import'] =
        'from dht11 import DHT11';
    Blockly.Python.definitions_['dht11_sensor'] =
        'dht_sensor = DHT11(' + pin + ')';

    return '';
};

/**
 * Block 2 — dht11_is_connected
 */
Blockly.Python.forBlock['dht11_is_connected'] = function (block) {
    window._dht11Guard();
    return ['dht_sensor.is_connected()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 3 — dht11_read_temperature (°C)
 */
Blockly.Python.forBlock['dht11_read_temperature'] = function (block) {
    window._dht11Guard();
    return ['dht_sensor.temperature()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 4 — dht11_read_temperature_f (°F)
 */
Blockly.Python.forBlock['dht11_read_temperature_f'] = function (block) {
    window._dht11Guard();
    return ['dht_sensor.temperature_f()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 5 — dht11_read_humidity (%)
 */
Blockly.Python.forBlock['dht11_read_humidity'] = function (block) {
    window._dht11Guard();
    return ['dht_sensor.humidity()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 6 — dht11_read_heat_index (°C)
 */
Blockly.Python.forBlock['dht11_read_heat_index'] = function (block) {
    window._dht11Guard();
    return ['dht_sensor.heat_index()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 7 — dht11_temp_greater_than
 */
Blockly.Python.forBlock['dht11_temp_greater_than'] = function (block) {
    window._dht11Guard();
    var threshold = block.getFieldValue('threshold') || '30';
    return [
        'dht_sensor.is_temp_greater_than(' + threshold + ')',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 8 — dht11_temp_less_than
 */
Blockly.Python.forBlock['dht11_temp_less_than'] = function (block) {
    window._dht11Guard();
    var threshold = block.getFieldValue('threshold') || '18';
    return [
        'dht_sensor.is_temp_less_than(' + threshold + ')',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 9 — dht11_humidity_greater_than
 */
Blockly.Python.forBlock['dht11_humidity_greater_than'] = function (block) {
    window._dht11Guard();
    var threshold = block.getFieldValue('threshold') || '70';
    return [
        'dht_sensor.is_humidity_greater_than(' + threshold + ')',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 10 — dht11_is_comfortable
 */
Blockly.Python.forBlock['dht11_is_comfortable'] = function (block) {
    window._dht11Guard();
    return [
        'dht_sensor.is_comfortable()',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 11 — dht11_print_readings
 */
Blockly.Python.forBlock['dht11_print_readings'] = function (block) {
    window._dht11Guard();
    return 'dht_sensor.print_readings()\n';
};

/**
 * Block 12 — dht11_wait_until_temp_greater
 */
Blockly.Python.forBlock['dht11_wait_until_temp_greater'] = function (block) {
    window._dht11Guard();
    Blockly.Python.definitions_['import_time'] = 'import time';
    var threshold = block.getFieldValue('threshold') || '30';
    return (
        'while not dht_sensor.is_temp_greater_than(' + threshold + '):\n' +
        '    time.sleep_ms(500)\n'
    );
};

/**
 * Block 13 — dht11_wait_until_humidity_greater
 */
Blockly.Python.forBlock['dht11_wait_until_humidity_greater'] = function (block) {
    window._dht11Guard();
    Blockly.Python.definitions_['import_time'] = 'import time';
    var threshold = block.getFieldValue('threshold') || '70';
    return (
        'while not dht_sensor.is_humidity_greater_than(' + threshold + '):\n' +
        '    time.sleep_ms(500)\n'
    );
};

// ============================================================
//  Reset guard flag before workspaceToCode
// ============================================================
(function () {
    var _orig = Blockly.Python.workspaceToCode
        ? Blockly.Python.workspaceToCode.bind(Blockly.Python)
        : null;

    if (_orig) {
        Blockly.Python.workspaceToCode = function (workspace) {
            window._dht11SetupUsed = false;
            return _orig(workspace);
        };
    }
})();

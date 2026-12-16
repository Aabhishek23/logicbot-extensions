// ============================================================
//  Ultrasonic Sensor (HC-SR04) Extension — Blocks & Generators
//  For MicroPython with microBlock IDE
//  Code target: class-based  →  from ultrasonic import Ultrasonic
//                              sensor = Ultrasonic(TRIG, ECHO)
// ============================================================

Blockly.defineBlocksWithJsonArray([

    // ── Block 1: Setup / Initialize sensor ──────────────────────────
    {
        "type": "ultrasonic_setup",
        "message0": "🔧 Ultrasonic Setup  TRIG Pin %1  ECHO Pin %2",
        "args0": [
            {
                "type": "field_number",
                "name": "trig",
                "value": 2,
                "min": 0,
                "max": 40,
                "precision": 1
            },
            {
                "type": "field_number",
                "name": "echo",
                "value": 3,
                "min": 0,
                "max": 40,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#E67E22",
        "tooltip": "HC-SR04 sensor ke TRIG aur ECHO pins set karo. Program ke shuru mein ek baar lagao.",
        "helpUrl": ""
    },

    // ── Block 2: distance in cm (value / reporter block) ─────────────
    {
        "type": "ultrasonic_get_distance_cm",
        "message0": "📏 distance (cm)",
        "output": "Number",
        "colour": "#E67E22",
        "tooltip": "HC-SR04 se measured distance centimeters mein return karta hai. Error par -1 return karta hai.",
        "helpUrl": ""
    },

    // ── Block 3: distance in inches (value / reporter block) ─────────
    {
        "type": "ultrasonic_get_distance_inch",
        "message0": "📏 distance (inch)",
        "output": "Number",
        "colour": "#E67E22",
        "tooltip": "HC-SR04 se measured distance inches mein return karta hai. Error par -1 return karta hai.",
        "helpUrl": ""
    },

    // ── Block 4: is object closer than? (Boolean reporter) ───────────
    {
        "type": "ultrasonic_is_closer_than",
        "message0": "⚠️ object closer than %1 cm?",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 20,
                "min": 1,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "output": "Boolean",
        "colour": "#E67E22",
        "tooltip": "Agar koi cheez diye gaye cm se paas ho to TRUE return karta hai. Obstacle detection ke liye perfect!",
        "helpUrl": ""
    },

    // ── Block 5: is object farther than? (Boolean reporter) ──────────
    {
        "type": "ultrasonic_is_farther_than",
        "message0": "🟢 object farther than %1 cm?",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 20,
                "min": 1,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "output": "Boolean",
        "colour": "#E67E22",
        "tooltip": "Agar detected object diye gaye cm se door ho to TRUE return karta hai.",
        "helpUrl": ""
    },

    // ── Block 6: Print distance to serial (statement) ────────────────
    {
        "type": "ultrasonic_print_distance",
        "message0": "🖨️ Print distance to serial",
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#E67E22",
        "tooltip": "Distance read karke serial monitor mein print karta hai (testing aur debugging ke liye).",
        "helpUrl": ""
    },

    // ── Block 7: Wait until object is closer than ────────────────────
    {
        "type": "ultrasonic_wait_until_closer",
        "message0": "⏳ Wait until object is closer than %1 cm",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 15,
                "min": 1,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#E67E22",
        "tooltip": "Program ko tab tak rokta hai jab tak koi object diye gaye distance (cm) ke andar nahi aa jaata.",
        "helpUrl": ""
    },

    // ── Block 8: Wait until object moves farther than ────────────────
    {
        "type": "ultrasonic_wait_until_farther",
        "message0": "⏳ Wait until object moves farther than %1 cm",
        "args0": [
            {
                "type": "field_number",
                "name": "threshold",
                "value": 30,
                "min": 1,
                "precision": 1
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#E67E22",
        "tooltip": "Program ko tab tak rokta hai jab tak object diye gaye distance (cm) se door nahi ho jaata.",
        "helpUrl": ""
    }

]);

// ============================================================
//  Guard Helper — setup block ke bina use hone par warning
// ============================================================
window._ultrasonicSetupUsed = false;

/**
 * Checks whether the setup block has been generated in this pass.
 * If not, injects a warning comment and default fallback code.
 */
window._ultrasonicGuard = function () {
    if (!window._ultrasonicSetupUsed) {
        // Inject a visible warning in the generated code
        Blockly.Python.definitions_['ultrasonic_warning'] =
            '# ⚠️  WARNING: "Ultrasonic Setup" block nahi lagaya!\n' +
            '# Default pins (TRIG=2, ECHO=3) use ho rahe hain.\n' +
            '# Sahi kaam ke liye pehle "Ultrasonic Setup" block lagao.';

        // Inject fallback import + object so code doesn't crash
        Blockly.Python.definitions_['ultrasonic_import'] =
            'from ultrasonic import Ultrasonic';
        Blockly.Python.definitions_['ultrasonic_sensor'] =
            'sensor = Ultrasonic(2, 3)  # fallback default pins';
    }
};

// ============================================================
//  Python Code Generators
// ============================================================

/**
 * Block 1 — ultrasonic_setup
 * Generates:
 *   from ultrasonic import Ultrasonic
 *   sensor = Ultrasonic(TRIG, ECHO)
 *
 * Uses Blockly.Python.definitions_ so the import & object
 * creation appear only ONCE at the top of the output, no matter
 * how many times the block appears.
 */
Blockly.Python.forBlock['ultrasonic_setup'] = function (block) {
    var trig = block.getFieldValue('trig') || '2';
    var echo = block.getFieldValue('echo') || '3';

    // Mark that the setup block was used in this generation pass
    window._ultrasonicSetupUsed = true;

    // Single import line (deduplicated by key)
    Blockly.Python.definitions_['ultrasonic_import'] =
        'from ultrasonic import Ultrasonic';

    // Single sensor object (re-defined each pass so pin values update)
    Blockly.Python.definitions_['ultrasonic_sensor'] =
        'sensor = Ultrasonic(' + trig + ', ' + echo + ')';

    return '';   // statement block → no inline code
};

/**
 * Block 2 — distance in cm
 * Generates: sensor.read_cm()
 */
Blockly.Python.forBlock['ultrasonic_get_distance_cm'] = function (block) {
    window._ultrasonicGuard();
    return ['sensor.read_cm()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 3 — distance in inches
 * Generates: sensor.read_inch()
 */
Blockly.Python.forBlock['ultrasonic_get_distance_inch'] = function (block) {
    window._ultrasonicGuard();
    return ['sensor.read_inch()', Blockly.Python.ORDER_FUNCTION_CALL];
};

/**
 * Block 4 — is closer than N cm?
 * Generates: sensor.is_closer_than(N)
 */
Blockly.Python.forBlock['ultrasonic_is_closer_than'] = function (block) {
    window._ultrasonicGuard();
    var threshold = block.getFieldValue('threshold') || '20';
    return [
        'sensor.is_closer_than(' + threshold + ')',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 5 — is farther than N cm?
 * Generates: sensor.is_farther_than(N)
 */
Blockly.Python.forBlock['ultrasonic_is_farther_than'] = function (block) {
    window._ultrasonicGuard();
    var threshold = block.getFieldValue('threshold') || '20';
    return [
        'sensor.is_farther_than(' + threshold + ')',
        Blockly.Python.ORDER_FUNCTION_CALL
    ];
};

/**
 * Block 6 — Print distance to serial
 * Generates: print(sensor.read_cm())
 */
Blockly.Python.forBlock['ultrasonic_print_distance'] = function (block) {
    window._ultrasonicGuard();
    // Also import time (needed for wait blocks but harmless here)
    Blockly.Python.definitions_['import_time'] = 'import time';
    return 'print(sensor.read_cm())\n';
};

/**
 * Block 7 — Wait until object is closer than N cm
 * Generates:
 *   while not sensor.is_closer_than(N):
 *       time.sleep_ms(50)
 */
Blockly.Python.forBlock['ultrasonic_wait_until_closer'] = function (block) {
    window._ultrasonicGuard();
    Blockly.Python.definitions_['import_time'] = 'import time';
    var threshold = block.getFieldValue('threshold') || '15';
    return (
        'while not sensor.is_closer_than(' + threshold + '):\n' +
        '    time.sleep_ms(50)\n'
    );
};

/**
 * Block 8 — Wait until object moves farther than N cm
 * Generates:
 *   while not sensor.is_farther_than(N):
 *       time.sleep_ms(50)
 */
Blockly.Python.forBlock['ultrasonic_wait_until_farther'] = function (block) {
    window._ultrasonicGuard();
    Blockly.Python.definitions_['import_time'] = 'import time';
    var threshold = block.getFieldValue('threshold') || '30';
    return (
        'while not sensor.is_farther_than(' + threshold + '):\n' +
        '    time.sleep_ms(50)\n'
    );
};

// ============================================================
//  Reset the setup-used flag before every code-generation pass
//  so that warnings are re-evaluated each time the user clicks
//  the Code tab.
// ============================================================
(function () {
    // Hook into Blockly's workspaceToCode if available
    var _orig = Blockly.Python.workspaceToCode
        ? Blockly.Python.workspaceToCode.bind(Blockly.Python)
        : null;

    if (_orig) {
        Blockly.Python.workspaceToCode = function (workspace) {
            window._ultrasonicSetupUsed = false;
            return _orig(workspace);
        };
    }
})();

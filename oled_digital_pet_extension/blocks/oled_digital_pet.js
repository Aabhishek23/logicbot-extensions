// ============================================================
//  OLED Digital Pet & Badge Extension — Blocks & Python Generators
//  For SSD1306 128x64 OLED on MicroPython (ESP32 / ESP32-C3)
// ============================================================

Blockly.defineBlocksWithJsonArray([
    {
        "type": "oled_pet_init",
        "message0": "OLED Pet Setup  SCL Pin %1  SDA Pin %2",
        "args0": [
            { "type": "field_number", "name": "scl", "value": 8, "min": 0, "max": 48, "precision": 1 },
            { "type": "field_number", "name": "sda", "value": 9, "min": 0, "max": 48, "precision": 1 }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8E44AD",
        "tooltip": "Initialize the 128x64 SSD1306 OLED display for your Digital Pet.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_show_emoji",
        "message0": "Pet Show Mood %1",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "mood",
                "options": [
                    ["Happy", "happy"],
                    ["Surprised", "surprised"],
                    ["Wink Left", "wink"],
                    ["Wink Right", "wink_right"],
                    ["Look Left", "look_left"],
                    ["Look Right", "look_right"],
                    ["Look Up", "look_up"],
                    ["Look Down", "look_down"],
                    ["Neutral", "neutral"],
                    ["Sad", "sad"],
                    ["Crying Left", "crying"],
                    ["Crying Right", "crying_right"]
                ]
            }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8E44AD",
        "tooltip": "Display a pixel-art emoji face mood on the OLED screen.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_animate_mood",
        "message0": "Pet Animate Emoji %1  Loops %2",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "anim",
                "options": [
                    ["Winking", "winking"],
                    ["Looking Around", "looking_around"],
                    ["Crying Left", "crying_left"],
                    ["Crying Right", "crying_right"],
                    ["Mood Change", "mood_change"]
                ]
            },
            { "type": "field_number", "name": "loops", "value": 3, "min": 1, "max": 20, "precision": 1 }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8E44AD",
        "tooltip": "Play an animated emoji sequence on the OLED screen.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_cat_action",
        "message0": "Cat Pet Action %1  Loops %2",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "action",
                "options": [
                    ["Blink (Cute)", "blink"],
                    ["Wink", "wink"],
                    ["Meow & Talk", "meow"],
                    ["Whisker Twitch", "whisker"],
                    ["Sleep (Zzz)", "sleep"],
                    ["Sleep Peek Eye", "peek"],
                    ["Angry Scratch!", "scratch"],
                    ["Look Around", "look_around"]
                ]
            },
            { "type": "field_number", "name": "loops", "value": 3, "min": 1, "max": 20, "precision": 1 }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#9B59B6",
        "tooltip": "Make your OLED Digital Cat Pet perform an animated action.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_scene",
        "message0": "Pet Show Scene %1  for %2 sec",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "scene",
                "options": [
                    ["Hot Tea & Steam", "tea"],
                    ["Pour Tea", "pour_tea"],
                    ["Sip Tea", "sip_tea"],
                    ["Windy Clouds", "windy"],
                    ["Rainy Clouds", "rainy"],
                    ["Thunderstorm", "thunderstorm"],
                    ["Clear Sunny Sky", "clear_sky"]
                ]
            },
            { "type": "field_number", "name": "duration", "value": 4, "min": 1, "max": 30, "precision": 1 }
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#9B59B6",
        "tooltip": "Play an animated background scene on the OLED screen.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_badge",
        "message0": "Show Name Badge  Top %1  Line 1 %2  Line 2 %3",
        "args0": [
            { "type": "field_input", "name": "header", "text": "** AIPL **" },
            { "type": "field_input", "name": "line1", "text": "Logic" },
            { "type": "field_input", "name": "line2", "text": "BOT" }
        ],
        "inputsInline": false,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#7D3C98",
        "tooltip": "Display a large-font custom name badge on the OLED screen.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_status_bar",
        "message0": "Show Pet Stats  Name %1  Happy %2 %%  Energy %3 %%",
        "args0": [
            { "type": "field_input", "name": "pet_name", "text": "Milo" },
            { "type": "field_number", "name": "happiness", "value": 90, "min": 0, "max": 100, "precision": 1 },
            { "type": "field_number", "name": "energy", "value": 80, "min": 0, "max": 100, "precision": 1 }
        ],
        "inputsInline": false,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#7D3C98",
        "tooltip": "Show your Digital Pet's name, happiness bar, and energy bar on the OLED.",
        "helpUrl": ""
    },
    {
        "type": "oled_pet_clear",
        "message0": "Clear OLED Pet Screen",
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8E44AD",
        "tooltip": "Clear everything on the OLED screen.",
        "helpUrl": ""
    }
]);

// Helper to guarantee oled_pet is imported and initialized
window._oledPetEnsureImport = function () {
    Blockly.Python.definitions_['import_oled_pet'] = 'import oled_pet';
};

Blockly.Python.forBlock['oled_pet_init'] = function (block) {
    window._oledPetEnsureImport();
    var scl = block.getFieldValue('scl') || '8';
    var sda = block.getFieldValue('sda') || '9';
    return 'oled_pet.init(scl=' + scl + ', sda=' + sda + ')\n';
};

Blockly.Python.forBlock['oled_pet_show_emoji'] = function (block) {
    window._oledPetEnsureImport();
    var mood = block.getFieldValue('mood') || 'happy';
    return 'oled_pet.show_emoji("' + mood + '")\n';
};

Blockly.Python.forBlock['oled_pet_animate_mood'] = function (block) {
    window._oledPetEnsureImport();
    var anim = block.getFieldValue('anim') || 'winking';
    var loops = block.getFieldValue('loops') || '3';
    return 'oled_pet.animate_emoji("' + anim + '", loops=' + loops + ')\n';
};

Blockly.Python.forBlock['oled_pet_cat_action'] = function (block) {
    window._oledPetEnsureImport();
    var action = block.getFieldValue('action') || 'blink';
    var loops = block.getFieldValue('loops') || '3';
    return 'oled_pet.cat_action("' + action + '", loops=' + loops + ')\n';
};

Blockly.Python.forBlock['oled_pet_scene'] = function (block) {
    window._oledPetEnsureImport();
    var scene = block.getFieldValue('scene') || 'tea';
    var duration = block.getFieldValue('duration') || '4';
    return 'oled_pet.show_scene("' + scene + '", duration=' + duration + ')\n';
};

Blockly.Python.forBlock['oled_pet_badge'] = function (block) {
    window._oledPetEnsureImport();
    var header = JSON.stringify(block.getFieldValue('header') || '** AIPL **');
    var line1 = JSON.stringify(block.getFieldValue('line1') || 'Logic');
    var line2 = JSON.stringify(block.getFieldValue('line2') || 'BOT');
    return 'oled_pet.show_badge(' + header + ', ' + line1 + ', ' + line2 + ')\n';
};

Blockly.Python.forBlock['oled_pet_status_bar'] = function (block) {
    window._oledPetEnsureImport();
    var name = JSON.stringify(block.getFieldValue('pet_name') || 'Milo');
    var happiness = block.getFieldValue('happiness') || '90';
    var energy = block.getFieldValue('energy') || '80';
    return 'oled_pet.show_stats(' + name + ', ' + happiness + ', ' + energy + ')\n';
};

Blockly.Python.forBlock['oled_pet_clear'] = function (block) {
    window._oledPetEnsureImport();
    return 'oled_pet.clear()\n';
};

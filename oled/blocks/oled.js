Blockly.defineBlocksWithJsonArray([
    {
        "type": "oled_init",
        "message0": "Initialize OLED width %1 height %2 I2C channel %3 SDA Pin %4 SCL Pin %5",
        "args0": [
            {"type": "input_value", "name": "width", "check": "Number"},
            {"type": "input_value", "name": "height", "check": "Number"},
            {"type": "input_value", "name": "i2c_ch", "check": "Number"},
            {"type": "input_value", "name": "sda", "check": "Number"},
            {"type": "input_value", "name": "scl", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Initialize SSD1306 OLED display using I2C communication.",
        "helpUrl": ""
    },
    {
        "type": "oled_clear",
        "message0": "OLED clear screen",
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Clear the screen buffer (fills with black).",
        "helpUrl": ""
    },
    {
        "type": "oled_fill",
        "message0": "OLED fill screen color %1",
        "args0": [
            {"type": "input_value", "name": "color", "check": "Number"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Fill the screen with specified color (0 for black, 1 for white).",
        "helpUrl": ""
    },
    {
        "type": "oled_update",
        "message0": "OLED update display",
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Update the physical screen with the buffer contents.",
        "helpUrl": ""
    },
    {
        "type": "oled_draw_text",
        "message0": "OLED draw text %1 at X %2 Y %3 color %4",
        "args0": [
            {"type": "input_value", "name": "text"},
            {"type": "input_value", "name": "x", "check": "Number"},
            {"type": "input_value", "name": "y", "check": "Number"},
            {"type": "input_value", "name": "color", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Draw text on the display using the standard small 8x8 font.",
        "helpUrl": ""
    },
    {
        "type": "oled_draw_large_text",
        "message0": "OLED draw large text %1 at X %2 Y %3",
        "args0": [
            {"type": "input_value", "name": "text"},
            {"type": "input_value", "name": "x", "check": "Number"},
            {"type": "input_value", "name": "y", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Draw text using the large FreeSans 20px font.",
        "helpUrl": ""
    },
    {
        "type": "oled_draw_pixel",
        "message0": "OLED draw pixel at X %1 Y %2 color %3",
        "args0": [
            {"type": "input_value", "name": "x", "check": "Number"},
            {"type": "input_value", "name": "y", "check": "Number"},
            {"type": "input_value", "name": "color", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Draw a single pixel on the display.",
        "helpUrl": ""
    },
    {
        "type": "oled_draw_line",
        "message0": "OLED draw line from X1 %1 Y1 %2 to X2 %3 Y2 %4 color %5",
        "args0": [
            {"type": "input_value", "name": "x1", "check": "Number"},
            {"type": "input_value", "name": "y1", "check": "Number"},
            {"type": "input_value", "name": "x2", "check": "Number"},
            {"type": "input_value", "name": "y2", "check": "Number"},
            {"type": "input_value", "name": "color", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Draw a line between two coordinates.",
        "helpUrl": ""
    },
    {
        "type": "oled_draw_rect",
        "message0": "OLED draw rectangle %1 at X %2 Y %3 width %4 height %5 color %6",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "rect_type",
                "options": [
                    ["outline", "rect"],
                    ["filled", "fill_rect"]
                ]
            },
            {"type": "input_value", "name": "x", "check": "Number"},
            {"type": "input_value", "name": "y", "check": "Number"},
            {"type": "input_value", "name": "w", "check": "Number"},
            {"type": "input_value", "name": "h", "check": "Number"},
            {"type": "input_value", "name": "color", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Draw an outline or a filled rectangle.",
        "helpUrl": ""
    },
    {
        "type": "oled_set_contrast",
        "message0": "OLED set contrast %1",
        "args0": [
            {"type": "input_value", "name": "contrast", "check": "Number"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Set the screen contrast (0 to 255).",
        "helpUrl": ""
    },
    {
        "type": "oled_invert",
        "message0": "OLED invert colors %1",
        "args0": [
            {"type": "input_value", "name": "invert", "check": "Number"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Invert the display colors (0 for normal, 1 for inverted).",
        "helpUrl": ""
    },
    {
        "type": "oled_scroll",
        "message0": "OLED scroll by X %1 Y %2",
        "args0": [
            {"type": "input_value", "name": "x", "check": "Number"},
            {"type": "input_value", "name": "y", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Scroll the screen buffer by X and Y pixels.",
        "helpUrl": ""
    },
    {
        "type": "oled_scroll_text",
        "message0": "OLED scroll text %1 %2 at Y %3 delay %4 ms",
        "args0": [
            {"type": "input_value", "name": "text"},
            {
                "type": "field_dropdown",
                "name": "dir",
                "options": [
                    ["scroll left", "left"],
                    ["scroll right", "right"],
                    ["scroll up", "up"],
                    ["scroll down", "down"]
                ]
            },
            {"type": "input_value", "name": "y", "check": "Number"},
            {"type": "input_value", "name": "delay", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Scroll text smoothly across the OLED display in the selected direction. Y sets the vertical row for left/right scroll, or horizontal column for up/down scroll.",
        "helpUrl": ""
    },
    {
        "type": "oled_scroll_display",
        "message0": "OLED scroll display %1 by %2 pixels",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "dir",
                "options": [
                    ["scroll left", "left"],
                    ["scroll right", "right"],
                    ["scroll up", "up"],
                    ["scroll down", "down"]
                ]
            },
            {"type": "input_value", "name": "step", "check": "Number"}
        ],
        "inputsInline": true,
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#1ABC9C",
        "tooltip": "Scroll the entire OLED display content left, right, up, or down by the specified number of pixels.",
        "helpUrl": ""
    }
]);

Blockly.Python.forBlock['oled_init'] = function(block) {
    Blockly.Python.definitions_['from_machine_import_pin'] = 'from machine import Pin';
    Blockly.Python.definitions_['from_machine_import_i2c'] = 'from machine import I2C';
    Blockly.Python.definitions_['import_ssd1306'] = 'import ssd1306';
    Blockly.Python.definitions_['import_freesans20'] = 'import freesans20';
    Blockly.Python.definitions_['from_writer_minimal_import_writer'] = 'from writer_minimal import Writer';

    var width = Blockly.Python.valueToCode(block, 'width', Blockly.Python.ORDER_ATOMIC) || '128';
    var height = Blockly.Python.valueToCode(block, 'height', Blockly.Python.ORDER_ATOMIC) || '64';
    var i2c_ch = Blockly.Python.valueToCode(block, 'i2c_ch', Blockly.Python.ORDER_ATOMIC) || '0';
    var sda = Blockly.Python.valueToCode(block, 'sda', Blockly.Python.ORDER_ATOMIC) || '8';
    var scl = Blockly.Python.valueToCode(block, 'scl', Blockly.Python.ORDER_ATOMIC) || '9';

    return `i2c = I2C(${i2c_ch}, scl=Pin(${scl}), sda=Pin(${sda}), freq=400000)\noled = ssd1306.SSD1306_I2C(${width}, ${height}, i2c)\nfont_writer = Writer(oled, freesans20)\n`;
};

Blockly.Python.forBlock['oled_clear'] = function(block) {
    return 'oled.fill(0)\n';
};

Blockly.Python.forBlock['oled_fill'] = function(block) {
    var color = Blockly.Python.valueToCode(block, 'color', Blockly.Python.ORDER_ATOMIC) || '0';
    return `oled.fill(${color})\n`;
};

Blockly.Python.forBlock['oled_update'] = function(block) {
    return 'oled.show()\n';
};

Blockly.Python.forBlock['oled_draw_text'] = function(block) {
    var text = Blockly.Python.valueToCode(block, 'text', Blockly.Python.ORDER_ATOMIC) || '""';
    var x = Blockly.Python.valueToCode(block, 'x', Blockly.Python.ORDER_ATOMIC) || '0';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '0';
    var color = Blockly.Python.valueToCode(block, 'color', Blockly.Python.ORDER_ATOMIC) || '1';
    return `oled.text(str(${text}), ${x}, ${y}, ${color})\n`;
};

Blockly.Python.forBlock['oled_draw_large_text'] = function(block) {
    var text = Blockly.Python.valueToCode(block, 'text', Blockly.Python.ORDER_ATOMIC) || '""';
    var x = Blockly.Python.valueToCode(block, 'x', Blockly.Python.ORDER_ATOMIC) || '0';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '0';
    return `font_writer.set_textpos(${y}, ${x})\nfont_writer.printstring(str(${text}))\n`;
};

Blockly.Python.forBlock['oled_draw_pixel'] = function(block) {
    var x = Blockly.Python.valueToCode(block, 'x', Blockly.Python.ORDER_ATOMIC) || '0';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '0';
    var color = Blockly.Python.valueToCode(block, 'color', Blockly.Python.ORDER_ATOMIC) || '1';
    return `oled.pixel(${x}, ${y}, ${color})\n`;
};

Blockly.Python.forBlock['oled_draw_line'] = function(block) {
    var x1 = Blockly.Python.valueToCode(block, 'x1', Blockly.Python.ORDER_ATOMIC) || '0';
    var y1 = Blockly.Python.valueToCode(block, 'y1', Blockly.Python.ORDER_ATOMIC) || '0';
    var x2 = Blockly.Python.valueToCode(block, 'x2', Blockly.Python.ORDER_ATOMIC) || '0';
    var y2 = Blockly.Python.valueToCode(block, 'y2', Blockly.Python.ORDER_ATOMIC) || '0';
    var color = Blockly.Python.valueToCode(block, 'color', Blockly.Python.ORDER_ATOMIC) || '1';
    return `oled.line(${x1}, ${y1}, ${x2}, ${y2}, ${color})\n`;
};

Blockly.Python.forBlock['oled_draw_rect'] = function(block) {
    var rect_type = block.getFieldValue('rect_type') || 'rect';
    var x = Blockly.Python.valueToCode(block, 'x', Blockly.Python.ORDER_ATOMIC) || '0';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '0';
    var w = Blockly.Python.valueToCode(block, 'w', Blockly.Python.ORDER_ATOMIC) || '10';
    var h = Blockly.Python.valueToCode(block, 'h', Blockly.Python.ORDER_ATOMIC) || '10';
    var color = Blockly.Python.valueToCode(block, 'color', Blockly.Python.ORDER_ATOMIC) || '1';
    return `oled.${rect_type}(${x}, ${y}, ${w}, ${h}, ${color})\n`;
};

Blockly.Python.forBlock['oled_set_contrast'] = function(block) {
    var contrast = Blockly.Python.valueToCode(block, 'contrast', Blockly.Python.ORDER_ATOMIC) || '255';
    return `oled.contrast(${contrast})\n`;
};

Blockly.Python.forBlock['oled_invert'] = function(block) {
    var invert = Blockly.Python.valueToCode(block, 'invert', Blockly.Python.ORDER_ATOMIC) || '1';
    return `oled.invert(${invert})\n`;
};

Blockly.Python.forBlock['oled_scroll'] = function(block) {
    var x = Blockly.Python.valueToCode(block, 'x', Blockly.Python.ORDER_ATOMIC) || '0';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '0';
    return `oled.scroll(${x}, ${y})\n`;
};

Blockly.Python.forBlock['oled_scroll_text'] = function(block) {
    Blockly.Python.definitions_['import_oled_scroll'] = 'import oled_scroll';

    var text = Blockly.Python.valueToCode(block, 'text', Blockly.Python.ORDER_ATOMIC) || '""';
    var dir = block.getFieldValue('dir') || 'left';
    var y = Blockly.Python.valueToCode(block, 'y', Blockly.Python.ORDER_ATOMIC) || '40';
    var delay = Blockly.Python.valueToCode(block, 'delay', Blockly.Python.ORDER_ATOMIC) || '20';

    return `oled.scroll_text(str(${text}), '${dir}', y=${y}, delay_ms=${delay})\n`;
};

Blockly.Python.forBlock['oled_scroll_display'] = function(block) {
    var dir = block.getFieldValue('dir') || 'left';
    var step = Blockly.Python.valueToCode(block, 'step', Blockly.Python.ORDER_ATOMIC) || '1';

    var dx = '0', dy = '0';
    if (dir === 'left') {
        dx = `-(${step})`;
    } else if (dir === 'right') {
        dx = `${step}`;
    } else if (dir === 'up') {
        dy = `-(${step})`;
    } else if (dir === 'down') {
        dy = `${step}`;
    }
    return `oled.scroll(${dx}, ${dy})\n`;
};

// -----------------------------------------------------------
// Character & Animation Extensions
// -----------------------------------------------------------
if (typeof getOledCharacterOptions !== "function") {
    window.getOledCharacterOptions = function() {
        if (window.OLEDCharacterCreator && typeof window.OLEDCharacterCreator.getCharacterOptions === "function") {
            return window.OLEDCharacterCreator.getCharacterOptions();
        }
        return [["Cat (128x64) 🐱", "cat"], ["Pikachu (128x64) ⚡", "pikachu"], ["Mario (128x64) 🍄", "mario"]];
    };
}

if (typeof getOledAnimationOptions !== "function") {
    window.getOledAnimationOptions = function() {
        if (window.OLEDCharacterCreator && typeof window.OLEDCharacterCreator.getAnimationOptions === "function") {
            return window.OLEDCharacterCreator.getAnimationOptions();
        }
        return [["Cat Walking (128x64) 🐱", "cat_walk"], ["Dino Running (128x64) 🦖", "dino_run"]];
    };
}

if (!Blockly.Blocks['oled_draw_character']) {
    Blockly.defineBlocksWithJsonArray([
        {
            "type": "oled_draw_character",
            "message0": "OLED draw character %1 at X %2 Y %3",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "char_name",
                    "options": window.getOledCharacterOptions
                },
                {"type": "input_value", "name": "x", "check": "Number"},
                {"type": "input_value", "name": "y", "check": "Number"}
            ],
            "inputsInline": true,
            "previousStatement": null,
            "nextStatement": null,
            "colour": "#9B59B6",
            "tooltip": "Draw character on OLED display"
        },
        {
            "type": "oled_animate_character",
            "message0": "OLED animate %1 at X %2 Y %3 speed %4 ms repeat %5 times",
            "args0": [
                {
                    "type": "field_dropdown",
                    "name": "anim_name",
                    "options": window.getOledAnimationOptions
                },
                {"type": "input_value", "name": "x", "check": "Number"},
                {"type": "input_value", "name": "y", "check": "Number"},
                {"type": "input_value", "name": "delay", "check": "Number"},
                {"type": "input_value", "name": "repeat", "check": "Number"}
            ],
            "inputsInline": true,
            "previousStatement": null,
            "nextStatement": null,
            "colour": "#7D3C98",
            "tooltip": "Animate character on OLED display"
        },
        {
            "type": "oled_open_character_creator",
            "message0": "🎨 Open Character Maker Tool",
            "inputsInline": true,
            "previousStatement": null,
            "nextStatement": null,
            "colour": "#E67E22"
        }
    ]);
}



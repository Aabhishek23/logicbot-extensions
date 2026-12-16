({
    name: "OLED",
    description: "Draw text, shapes, and custom large fonts on your SSD1306 OLED screen!",
    icon: "logo.png",
    author: "microBlock",
    version: "1.1.0",
    color: "#1ABC9C",
    blocks: [
        {
            xml: `<block type="oled_init">
                <value name="width">
                    <shadow type="math_number">
                        <field name="NUM">128</field>
                    </shadow>
                </value>
                <value name="height">
                    <shadow type="math_number">
                        <field name="NUM">64</field>
                    </shadow>
                </value>
                <value name="i2c_ch">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="sda">
                    <shadow type="math_number">
                        <field name="NUM">8</field>
                    </shadow>
                </value>
                <value name="scl">
                    <shadow type="math_number">
                        <field name="NUM">9</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_clear"></block>`
        },
        {
            xml: `<block type="oled_fill">
                <value name="color">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_update"></block>`
        },
        {
            xml: `<block type="oled_draw_text">
                <value name="text">
                    <shadow type="text">
                        <field name="TEXT">Hello</field>
                    </shadow>
                </value>
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="color">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_draw_large_text">
                <value name="text">
                    <shadow type="text">
                        <field name="TEXT">Logic</field>
                    </shadow>
                </value>
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">15</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">20</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_draw_pixel">
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="color">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_draw_line">
                <value name="x1">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="y1">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="x2">
                    <shadow type="math_number">
                        <field name="NUM">120</field>
                    </shadow>
                </value>
                <value name="y2">
                    <shadow type="math_number">
                        <field name="NUM">60</field>
                    </shadow>
                </value>
                <value name="color">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_draw_rect">
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="w">
                    <shadow type="math_number">
                        <field name="NUM">20</field>
                    </shadow>
                </value>
                <value name="h">
                    <shadow type="math_number">
                        <field name="NUM">20</field>
                    </shadow>
                </value>
                <value name="color">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_set_contrast">
                <value name="contrast">
                    <shadow type="math_number">
                        <field name="NUM">255</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_invert">
                <value name="invert">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_scroll_text">
                <value name="text">
                    <shadow type="text">
                        <field name="TEXT">Welcome Mansi </field>
                    </shadow>
                </value>
                <field name="dir">left</field>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">40</field>
                    </shadow>
                </value>
                <value name="delay">
                    <shadow type="math_number">
                        <field name="NUM">20</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_scroll_display">
                <field name="dir">left</field>
                <value name="step">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_scroll">
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">1</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_open_character_creator"></block>`
        },
        {
            xml: `<block type="oled_draw_character">
                <field name="char_name">mario</field>
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">32</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
            </block>`
        },
        {
            xml: `<block type="oled_animate_character">
                <field name="anim_name">dino_run</field>
                <value name="x">
                    <shadow type="math_number">
                        <field name="NUM">32</field>
                    </shadow>
                </value>
                <value name="y">
                    <shadow type="math_number">
                        <field name="NUM">0</field>
                    </shadow>
                </value>
                <value name="delay">
                    <shadow type="math_number">
                        <field name="NUM">200</field>
                    </shadow>
                </value>
                <value name="repeat">
                    <shadow type="math_number">
                        <field name="NUM">5</field>
                    </shadow>
                </value>
            </block>`
        }
    ]
})

({
    name: "OLED Digital Pet",
    description: "Interactive OLED Digital Pet, Emojis & Name Badge for 128x64 SSD1306 OLED! Kids can animate pet moods, blinking/sleeping/scratching cat actions, weather & tea scenes, pet stats HUD, and custom badges.",
    icon: "icon.svg",
    author: "LogicBlocks",
    version: "1.0.0",
    color: "#8E44AD",
    category: "Display",
    blocks: [
        {
            xml: `<block type="oled_pet_init">
                <field name="scl">8</field>
                <field name="sda">9</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_show_emoji">
                <field name="mood">happy</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_animate_mood">
                <field name="anim">winking</field>
                <field name="loops">3</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_cat_action">
                <field name="action">blink</field>
                <field name="loops">3</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_scene">
                <field name="scene">tea</field>
                <field name="duration">4</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_badge">
                <field name="header">** AIPL **</field>
                <field name="line1">Logic</field>
                <field name="line2">BOT</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_status_bar">
                <field name="pet_name">Milo</field>
                <field name="happiness">90</field>
                <field name="energy">80</field>
            </block>`
        },
        {
            xml: `<block type="oled_pet_clear"></block>`
        }
    ]
})

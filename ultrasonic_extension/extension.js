({
    name: "Ultrasonic",
    description: "🔊 HC-SR04 ultrasonic sensor se distance measure karo! Obstacle detection, smart cars, aur cool robotics projects ke liye.",
    icon: "icon.png",
    author: "microBlock",
    version: "2.0.0",
    color: "#E67E22",
    blocks: [
        {
            xml: `<block type="ultrasonic_setup">
                <field name="trig">2</field>
                <field name="echo">3</field>
            </block>`
        },
        {
            xml: `<block type="ultrasonic_get_distance_cm"></block>`
        },
        {
            xml: `<block type="ultrasonic_get_distance_inch"></block>`
        },
        {
            xml: `<block type="ultrasonic_is_closer_than">
                <field name="threshold">20</field>
            </block>`
        },
        {
            xml: `<block type="ultrasonic_is_farther_than">
                <field name="threshold">20</field>
            </block>`
        },
        {
            xml: `<block type="ultrasonic_print_distance"></block>`
        },
        {
            xml: `<block type="ultrasonic_wait_until_closer">
                <field name="threshold">15</field>
            </block>`
        },
        {
            xml: `<block type="ultrasonic_wait_until_farther">
                <field name="threshold">30</field>
            </block>`
        }
    ]
})

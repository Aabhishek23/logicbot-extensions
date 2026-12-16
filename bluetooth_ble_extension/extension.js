({
    name: "Bluetooth",
    description: "Bluetooth Low Energy (BLE) Nordic UART extension for ESP32 / ESP32-C3 Logic Boards. Receive commands & key-value data from the Bluetooth App Builder and send live sensor telemetry back.",
    icon: "icon.svg",
    author: "microBlock-IDE",
    version: "1.0.0",
    color: "#2980B9",
    blocks: [
        {
            xml: '<label text="Setup"></label>'
        },
        {
            xml: `
                <block type="ble_start">
                    <value name="name">
                        <shadow type="text">
                            <field name="TEXT">LogicBot</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        {
            xml: '<label text="Events (Non-Blocking)"></label>'
        },
        "ble_on_message",
        {
            xml: `
                <block type="ble_on_command">
                    <value name="cmd">
                        <shadow type="text">
                            <field name="TEXT">LED</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        {
            xml: `
                <block type="ble_on_key">
                    <value name="key">
                        <shadow type="text">
                            <field name="TEXT">SPEED</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        "ble_on_connection",
        {
            xml: '<label text="Polling &amp; Read"></label>'
        },
        {
            xml: `
                <block type="ble_command_received">
                    <value name="cmd">
                        <shadow type="text">
                            <field name="TEXT">FWD</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        {
            xml: `
                <block type="ble_get_value">
                    <value name="key">
                        <shadow type="text">
                            <field name="TEXT">SPEED</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        "ble_last_message",
        "ble_is_connected",
        {
            xml: '<label text="Send Telemetry"></label>'
        },
        {
            xml: `
                <block type="ble_send_kv">
                    <value name="key">
                        <shadow type="text">
                            <field name="TEXT">TEMP</field>
                        </shadow>
                    </value>
                    <value name="value">
                        <shadow type="math_number">
                            <field name="NUM">28</field>
                        </shadow>
                    </value>
                </block>
            `
        },
        {
            xml: `
                <block type="ble_send_text">
                    <value name="text">
                        <shadow type="text">
                            <field name="TEXT">Hello</field>
                        </shadow>
                    </value>
                </block>
            `
        }
    ]
})

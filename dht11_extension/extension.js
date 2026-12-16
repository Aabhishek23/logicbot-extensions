({
    name: "DHT11",
    description: "🌡️ DHT11 Temperature & Humidity Sensor library for MicroPython. Measure temperature (°C/°F), humidity, heat index, and detect comfort levels.",
    icon: "icon.png",
    author: "microBlock",
    version: "1.1.0",
    color: "#028090",
    blocks: [
        {
            xml: `<block type="dht11_setup">
                <field name="pin">4</field>
            </block>`
        },
        {
            xml: `<block type="dht11_is_connected"></block>`
        },
        {
            xml: `<block type="dht11_read_temperature"></block>`
        },
        {
            xml: `<block type="dht11_read_temperature_f"></block>`
        },
        {
            xml: `<block type="dht11_read_humidity"></block>`
        },
        {
            xml: `<block type="dht11_read_heat_index"></block>`
        },
        {
            xml: `<block type="dht11_temp_greater_than">
                <field name="threshold">30</field>
            </block>`
        },
        {
            xml: `<block type="dht11_temp_less_than">
                <field name="threshold">18</field>
            </block>`
        },
        {
            xml: `<block type="dht11_humidity_greater_than">
                <field name="threshold">70</field>
            </block>`
        },
        {
            xml: `<block type="dht11_is_comfortable"></block>`
        },
        {
            xml: `<block type="dht11_print_readings"></block>`
        },
        {
            xml: `<block type="dht11_wait_until_temp_greater">
                <field name="threshold">30</field>
            </block>`
        },
        {
            xml: `<block type="dht11_wait_until_humidity_greater">
                <field name="threshold">70</field>
            </block>`
        }
    ]
})

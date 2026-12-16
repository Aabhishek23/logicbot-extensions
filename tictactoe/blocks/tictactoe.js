Blockly.defineBlocksWithJsonArray([
    {
        "type": "tictactoe_control",
        "message0": "send %1 to Tic Tac Toe",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "command",
                "options": [
                    ["left", "left"],
                    ["right", "right"],
                    ["OK", "ok"],
                    ["reset", "reset"]
                ]
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8E44AD",
        "tooltip": "Send a control command to the Tic Tac Toe widget on the dashboard.",
        "helpUrl": ""
    }
]);

Blockly.Python.forBlock['tictactoe_control'] = function(block) {
    var command = block.getFieldValue('command');
    return 'print("tictactoe=" + "' + command + '")\n';
};

Blockly.JavaScript['tictactoe_control'] = function(block) {
    var command = block.getFieldValue('command');
    return 'Serial.println("tictactoe=" + String("' + command + '"));\n';
};

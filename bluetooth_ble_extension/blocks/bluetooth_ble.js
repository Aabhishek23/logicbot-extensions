// ============================================================
//  Bluetooth (BLE) Extension — Blocks & MicroPython Generators
//  Nordic UART Service (NUS) for ESP32 / ESP32-C3 / LogicBoard
// ============================================================

(function() {
  Blockly.defineBlocksWithJsonArray([
    {
      "type": "ble_start",
      "message0": "start Bluetooth as %1",
      "args0": [
        {
          "type": "input_value",
          "name": "name",
          "check": "String"
        }
      ],
      "inputsInline": true,
      "previousStatement": null,
      "nextStatement": null,
      "colour": "#2980B9",
      "tooltip": "Activate BLE Nordic UART Service and start advertising with the given device name",
      "helpUrl": ""
    },
    {
      "type": "ble_on_command",
      "message0": "when Bluetooth command %1 received %2 %3",
      "args0": [
        {
          "type": "input_value",
          "name": "cmd",
          "check": "String"
        },
        {
          "type": "input_dummy"
        },
        {
          "type": "input_statement",
          "name": "do"
        }
      ],
      "inputsInline": true,
      "colour": "#2980B9",
      "tooltip": "Non-blocking event: runs automatically whenever the exact Bluetooth command is received",
      "helpUrl": ""
    },
    {
      "type": "ble_on_message",
      "message0": "when any Bluetooth message received %1 %2",
      "args0": [
        {
          "type": "input_dummy"
        },
        {
          "type": "input_statement",
          "name": "do"
        }
      ],
      "inputsInline": true,
      "colour": "#2980B9",
      "tooltip": "Non-blocking event: runs whenever ANY Bluetooth text message arrives (use 'last Bluetooth message' to read it)",
      "helpUrl": ""
    },
    {
      "type": "ble_on_key",
      "message0": "when Bluetooth key %1 received %2 %3",
      "args0": [
        {
          "type": "input_value",
          "name": "key",
          "check": "String"
        },
        {
          "type": "input_dummy"
        },
        {
          "type": "input_statement",
          "name": "do"
        }
      ],
      "inputsInline": true,
      "colour": "#2980B9",
      "tooltip": "Non-blocking event: runs when a KEY:VALUE Bluetooth packet arrives (read value with 'Bluetooth value of')",
      "helpUrl": ""
    },
    {
      "type": "ble_on_connection",
      "message0": "when Bluetooth %1 %2 %3",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "state",
          "options": [
            ["connected", "CONNECTED"],
            ["disconnected", "DISCONNECTED"]
          ]
        },
        {
          "type": "input_dummy"
        },
        {
          "type": "input_statement",
          "name": "do"
        }
      ],
      "inputsInline": true,
      "colour": "#2980B9",
      "tooltip": "Non-blocking event: runs when a Bluetooth app connects or disconnects",
      "helpUrl": ""
    },
    {
      "type": "ble_command_received",
      "message0": "Bluetooth command %1 received?",
      "args0": [
        {
          "type": "input_value",
          "name": "cmd",
          "check": "String"
        }
      ],
      "inputsInline": true,
      "output": "Boolean",
      "colour": "#2980B9",
      "tooltip": "Polling check: returns True once if the specified Bluetooth command was received",
      "helpUrl": ""
    },
    {
      "type": "ble_get_value",
      "message0": "Bluetooth value of %1",
      "args0": [
        {
          "type": "input_value",
          "name": "key",
          "check": "String"
        }
      ],
      "inputsInline": true,
      "output": [
        "Number",
        "String"
      ],
      "colour": "#2980B9",
      "tooltip": "Returns the latest value received for a Bluetooth KEY:VALUE packet (auto-parsed as number if numeric)",
      "helpUrl": ""
    },
    {
      "type": "ble_last_message",
      "message0": "last Bluetooth message",
      "inputsInline": true,
      "output": "String",
      "colour": "#2980B9",
      "tooltip": "Returns the most recent text message received over Bluetooth",
      "helpUrl": ""
    },
    {
      "type": "ble_is_connected",
      "message0": "is Bluetooth connected?",
      "inputsInline": true,
      "output": "Boolean",
      "colour": "#2980B9",
      "tooltip": "Returns True while a phone or browser is connected over Bluetooth",
      "helpUrl": ""
    },
    {
      "type": "ble_send_kv",
      "message0": "Bluetooth send key %1 value %2",
      "args0": [
        {
          "type": "input_value",
          "name": "key",
          "check": "String"
        },
        {
          "type": "input_value",
          "name": "value"
        }
      ],
      "inputsInline": true,
      "previousStatement": null,
      "nextStatement": null,
      "colour": "#2980B9",
      "tooltip": "Send KEY:VALUE telemetry over Bluetooth TX Notify back to the app",
      "helpUrl": ""
    },
    {
      "type": "ble_send_text",
      "message0": "Bluetooth send text %1",
      "args0": [
        {
          "type": "input_value",
          "name": "text",
          "check": "String"
        }
      ],
      "inputsInline": true,
      "previousStatement": null,
      "nextStatement": null,
      "colour": "#2980B9",
      "tooltip": "Send plain text message over Bluetooth TX Notify back to the app",
      "helpUrl": ""
    }
  ]);

  function ensureBleRuntime() {
    Blockly.Python.definitions_['import_ble_uart'] = 'from ble_uart import BLEUART';
    Blockly.Python.definitions_['ble_uart_instance'] = '_ble = BLEUART()';
  }

  function getBleCallbackGlobals(block) {
    var globals = [];
    var workspace = block.workspace;
    var variables = (workspace && Blockly.Variables.allUsedVarModels(workspace)) || [];
    for (var i = 0, variable; (variable = variables[i]); i++) {
      var varName = variable.name;
      if (block.getVars().indexOf(varName) === -1) {
        globals.push(Blockly.Python.nameDB_.getName(varName, Blockly.VARIABLE_CATEGORY_NAME));
      }
    }
    var devVarList = (workspace && Blockly.Variables.allDeveloperVariables(workspace)) || [];
    for (var i = 0; i < devVarList.length; i++) {
      globals.push(Blockly.Python.nameDB_.getName(devVarList[i], Blockly.Names.DEVELOPER_VARIABLE_TYPE));
    }
    return globals.length ? Blockly.Python.INDENT + 'global ' + globals.join(', ') : '';
  }

  Blockly.Python.forBlock['ble_start'] = function(block) {
    ensureBleRuntime();
    var value_name = Blockly.Python.valueToCode(block, 'name', Blockly.Python.ORDER_ATOMIC) || '"LogicBot"';
    return `_ble.start(${value_name})\n`;
  };

  Blockly.Python.forBlock['ble_on_command'] = function(block) {
    ensureBleRuntime();
    var value_cmd = Blockly.Python.valueToCode(block, 'cmd', Blockly.Python.ORDER_ATOMIC) || '"LED"';
    var statements_do = Blockly.Python.statementToCode(block, 'do');
    var globalLine = getBleCallbackGlobals(block);
    var body = statements_do ? statements_do.replace(/\n$/, '') : Blockly.Python.INDENT + 'pass';

    var lines = ['def ' + Blockly.Python.FUNCTION_NAME_PLACEHOLDER_ + '():'];
    if (globalLine) {
      lines.push(globalLine);
    }
    lines.push(body);

    var safeId = (block.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    var fnName = Blockly.Python.provideFunction_(`onBleCmd_${safeId}`, lines);
    Blockly.Python.definitions_[`ble_reg_${fnName}`] = `_ble.on_cmd(${value_cmd}, ${fnName})`;
    return '';
  };

  Blockly.Python.forBlock['ble_on_message'] = function(block) {
    ensureBleRuntime();
    var statements_do = Blockly.Python.statementToCode(block, 'do');
    var globalLine = getBleCallbackGlobals(block);
    var body = statements_do ? statements_do.replace(/\n$/, '') : Blockly.Python.INDENT + 'pass';

    var lines = ['def ' + Blockly.Python.FUNCTION_NAME_PLACEHOLDER_ + '():'];
    if (globalLine) {
      lines.push(globalLine);
    }
    lines.push(body);

    var safeId = (block.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    var fnName = Blockly.Python.provideFunction_(`onBleMsg_${safeId}`, lines);
    Blockly.Python.definitions_[`ble_reg_${fnName}`] = `_ble.on_msg(${fnName})`;
    return '';
  };

  Blockly.Python.forBlock['ble_on_key'] = function(block) {
    ensureBleRuntime();
    var value_key = Blockly.Python.valueToCode(block, 'key', Blockly.Python.ORDER_ATOMIC) || '"SPEED"';
    var statements_do = Blockly.Python.statementToCode(block, 'do');
    var globalLine = getBleCallbackGlobals(block);
    var body = statements_do ? statements_do.replace(/\n$/, '') : Blockly.Python.INDENT + 'pass';

    var lines = ['def ' + Blockly.Python.FUNCTION_NAME_PLACEHOLDER_ + '():'];
    if (globalLine) {
      lines.push(globalLine);
    }
    lines.push(body);

    var safeId = (block.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    var fnName = Blockly.Python.provideFunction_(`onBleKey_${safeId}`, lines);
    Blockly.Python.definitions_[`ble_reg_${fnName}`] = `_ble.on_key(${value_key}, ${fnName})`;
    return '';
  };

  Blockly.Python.forBlock['ble_on_connection'] = function(block) {
    ensureBleRuntime();
    var state = block.getFieldValue('state') === 'CONNECTED' ? 'True' : 'False';
    var statements_do = Blockly.Python.statementToCode(block, 'do');
    var globalLine = getBleCallbackGlobals(block);
    var body = statements_do ? statements_do.replace(/\n$/, '') : Blockly.Python.INDENT + 'pass';

    var lines = ['def ' + Blockly.Python.FUNCTION_NAME_PLACEHOLDER_ + '():'];
    if (globalLine) {
      lines.push(globalLine);
    }
    lines.push(body);

    var safeId = (block.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    var fnName = Blockly.Python.provideFunction_(`onBleConn_${safeId}`, lines);
    Blockly.Python.definitions_[`ble_reg_${fnName}`] = `_ble.on_conn(${state}, ${fnName})`;
    return '';
  };

  Blockly.Python.forBlock['ble_command_received'] = function(block) {
    ensureBleRuntime();
    var value_cmd = Blockly.Python.valueToCode(block, 'cmd', Blockly.Python.ORDER_ATOMIC) || '"FWD"';
    return [`_ble.check_cmd(${value_cmd})`, Blockly.Python.ORDER_NONE];
  };

  Blockly.Python.forBlock['ble_get_value'] = function(block) {
    ensureBleRuntime();
    var value_key = Blockly.Python.valueToCode(block, 'key', Blockly.Python.ORDER_ATOMIC) || '"SPEED"';
    return [`_ble.get_val(${value_key})`, Blockly.Python.ORDER_NONE];
  };

  Blockly.Python.forBlock['ble_last_message'] = function(block) {
    ensureBleRuntime();
    return ['_ble.last_msg', Blockly.Python.ORDER_ATOMIC];
  };

  Blockly.Python.forBlock['ble_is_connected'] = function(block) {
    ensureBleRuntime();
    return ['_ble.connected', Blockly.Python.ORDER_ATOMIC];
  };

  Blockly.Python.forBlock['ble_send_kv'] = function(block) {
    ensureBleRuntime();
    var value_key = Blockly.Python.valueToCode(block, 'key', Blockly.Python.ORDER_ATOMIC) || '"TEMP"';
    var value_val = Blockly.Python.valueToCode(block, 'value', Blockly.Python.ORDER_ATOMIC) || '0';
    return `_ble.send(str(${value_key}) + ":" + str(${value_val}))\n`;
  };

  Blockly.Python.forBlock['ble_send_text'] = function(block) {
    ensureBleRuntime();
    var value_text = Blockly.Python.valueToCode(block, 'text', Blockly.Python.ORDER_ATOMIC) || '"Hello"';
    return `_ble.send(${value_text})\n`;
  };
})();

'use strict';
// PCSwitch VS Code sender. Lets the phone put a message into the Copilot Chat box of this VS Code window.
// On start it listens on 127.0.0.1 on a free port and writes the port and a random token to
// %APPDATA%\PCSwitch\vscode-send.json, where the PCSwitch agent reads them.

const vscode = require('vscode');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createServer, newToken } = require('./server');

let server = null;
let infoFile = null;

function configDir() {
  const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
  return path.join(appData, 'PCSwitch');
}

async function sendText(text) {
  // "chat.open" with isPartialQuery false submits the query in the chat view (the same as sending it by hand)
  await vscode.commands.executeCommand('workbench.action.chat.open', { query: text, isPartialQuery: false });
}

function activate(context) {
  const token = newToken();
  server = createServer({ token, sendText });
  server.listen(0, '127.0.0.1', () => {
    const port = server.address().port;
    const dir = configDir();
    try {
      fs.mkdirSync(dir, { recursive: true });
      infoFile = path.join(dir, 'vscode-send.json');
      fs.writeFileSync(infoFile, JSON.stringify({ port, token, pid: process.pid, started: Date.now() }), { mode: 0o600 });
    } catch (err) {
      vscode.window.showWarningMessage('PCSwitch: could not write ' + (infoFile || dir) + ': ' + err.message);
    }
  });
  server.on('error', (err) => vscode.window.showWarningMessage('PCSwitch sender: ' + err.message));
  context.subscriptions.push({ dispose: deactivate });
}

function deactivate() {
  try {
    // remove the file only if it still belongs to this window
    if (infoFile && fs.existsSync(infoFile)) {
      const info = JSON.parse(fs.readFileSync(infoFile, 'utf8'));
      if (info.pid === process.pid) fs.unlinkSync(infoFile);
    }
  } catch (_) { /* best effort */ }
  if (server) { server.close(); server = null; }
}

module.exports = { activate, deactivate };

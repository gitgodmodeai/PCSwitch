'use strict';
// The local HTTP side of the PCSwitch VS Code sender. It only listens on 127.0.0.1 and only accepts a message
// with the token the extension made for this run. The extension passes sendText, which puts the text into the
// Copilot Chat input and submits it.

const http = require('http');
const crypto = require('crypto');

const MAX_CHARS = 2000;
const MAX_BODY = 8 * 1024;

function newToken() {
  return crypto.randomBytes(24).toString('hex');
}

function createServer({ token, sendText }) {
  return http.createServer((req, res) => {
    const reply = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(body));
    };
    if (req.method !== 'POST' || req.url !== '/send') return reply(404, { error: 'not found' });
    if (req.headers['x-pcswitch-token'] !== token) return reply(401, { error: 'bad token' });
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reply(413, { error: 'too large' });
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', async () => {
      if (req.destroyed) return;
      let text;
      try {
        text = JSON.parse(Buffer.concat(chunks).toString('utf8')).text;
      } catch (_) {
        return reply(400, { error: 'bad json' });
      }
      text = typeof text === 'string' ? text.trim() : '';
      if (!text) return reply(400, { error: 'empty message' });
      if (text.length > MAX_CHARS) return reply(400, { error: 'message too long' });
      try {
        await sendText(text);
        reply(200, { ok: true });
      } catch (err) {
        reply(500, { error: String((err && err.message) || err) });
      }
    });
  });
}

module.exports = { createServer, newToken, MAX_CHARS };

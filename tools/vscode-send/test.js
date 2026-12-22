'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createServer, newToken, MAX_CHARS } = require('./server');

function start(sendText) {
  const token = 'secret-token';
  const server = createServer({ token, sendText });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({
    server,
    token,
    url: `http://127.0.0.1:${server.address().port}/send`,
  })));
}

async function post(url, body, headers = {}) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: r.status, body: await r.json().catch(() => null) };
}

test('sends the text with the right token', async () => {
  const sent = [];
  const { server, token, url } = await start(async (t) => sent.push(t));
  try {
    const r = await post(url, { text: '  hello from phone  ' }, { 'X-PCSwitch-Token': token });
    assert.strictEqual(r.status, 200);
    assert.deepStrictEqual(sent, ['hello from phone']);
  } finally { server.close(); }
});

test('refuses a wrong or missing token and sends nothing', async () => {
  const sent = [];
  const { server, url } = await start(async (t) => sent.push(t));
  try {
    assert.strictEqual((await post(url, { text: 'x' })).status, 401);
    assert.strictEqual((await post(url, { text: 'x' }, { 'X-PCSwitch-Token': 'wrong' })).status, 401);
    assert.deepStrictEqual(sent, []);
  } finally { server.close(); }
});

test('refuses empty, long and bad bodies', async () => {
  const { server, token, url } = await start(async () => {});
  const h = { 'X-PCSwitch-Token': token };
  try {
    assert.strictEqual((await post(url, { text: '   ' }, h)).status, 400);
    assert.strictEqual((await post(url, { text: 'a'.repeat(MAX_CHARS + 1) }, h)).status, 400);
    assert.strictEqual((await post(url, '{not json', h)).status, 400);
    assert.strictEqual((await post(url, { text: 5 }, h)).status, 400);
  } finally { server.close(); }
});

test('reports a failure of the chat command as 500', async () => {
  const { server, token, url } = await start(async () => { throw new Error('chat is closed'); });
  try {
    const r = await post(url, { text: 'hi' }, { 'X-PCSwitch-Token': token });
    assert.strictEqual(r.status, 500);
    assert.strictEqual(r.body.error, 'chat is closed');
  } finally { server.close(); }
});

test('only answers POST /send', async () => {
  const { server, token } = await start(async () => {});
  const { port } = server.address();
  try {
    const r = await fetch(`http://127.0.0.1:${port}/other`, { method: 'POST', headers: { 'X-PCSwitch-Token': token } });
    assert.strictEqual(r.status, 404);
  } finally { server.close(); }
});

test('tokens differ between runs', () => {
  assert.notStrictEqual(newToken(), newToken());
  assert.strictEqual(newToken().length, 48);
});

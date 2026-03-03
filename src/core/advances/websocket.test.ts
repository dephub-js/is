import { equal } from 'node:assert';
import { test } from 'node:test';

import { webSocket } from './websocket.js';

await test('Websocket', () => {
  const ws = new WebSocket('wss://echo.websocket.org');
  equal(webSocket(ws), true);
  ws.close();
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { arrayBuffer } from './buffer.ts';

await test('ArrayBuffer', () => {
  equal(arrayBuffer(new ArrayBuffer()), true);
});

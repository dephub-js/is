import { equal } from 'node:assert';
import { test } from 'node:test';

import { dataView } from './data.ts';

await test('DataView', () => {
  equal(dataView(new DataView(new ArrayBuffer(8))), true);
});

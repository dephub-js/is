import { equal } from 'node:assert';
import { test } from 'node:test';

import { map } from './map.js';

await test('Map', () => {
  equal(map(new Map()), true);
});

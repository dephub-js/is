import { equal } from 'node:assert';
import { test } from 'node:test';

import { map } from './map.ts';

await test('Map', () => {
  equal(map(new Map()), true);
});

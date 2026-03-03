import { equal } from 'node:assert';
import { test } from 'node:test';

import { blob } from './blob.js';

await test('Blob', () => {
  equal(blob(new Blob()), true);
});

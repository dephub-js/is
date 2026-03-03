import { equal } from 'node:assert';
import { test } from 'node:test';

import { file } from './file.js';

await test('File', () => {
  equal(file(new File(['abc'], 'x.txt')), true);
});

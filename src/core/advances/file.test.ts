import { equal } from 'node:assert';
import { test } from 'node:test';

import { file } from './file.ts';

await test('File', () => {
  equal(file(new File(['abc'], 'x.txt')), true);
});

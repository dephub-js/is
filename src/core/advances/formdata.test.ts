import { equal } from 'node:assert';
import { test } from 'node:test';

import { formData } from './formdata.ts';

await test('Formdata', () => {
  equal(formData(new FormData()), true);
});

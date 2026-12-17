import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs
  .readFileSync(getFixturePath(filename), 'utf-8')
  .replace(/\r\n/g, '\n')
  .trim();

test.each(['json', 'yml'])('stylish %s diff', (extension) => {
  const filepath1 = getFixturePath(`file1.${extension}`);
  const filepath2 = getFixturePath(`file2.${extension}`);
  const expected = readFixture('expected_stylish.txt');

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
  expect(genDiff(filepath1, filepath2, 'stylish')).toEqual(expected);
});

test.each(['json', 'yml'])('plain %s diff', (extension) => {
  const filepath1 = getFixturePath(`file1.${extension}`);
  const filepath2 = getFixturePath(`file2.${extension}`);
  const expected = readFixture('expected_plain.txt');

  expect(genDiff(filepath1, filepath2, 'plain')).toEqual(expected);
});

test.each(['json', 'yml'])('json %s diff', (extension) => {
  const filepath1 = getFixturePath(`file1.${extension}`);
  const filepath2 = getFixturePath(`file2.${extension}`);
  const expected = readFixture('expected_json.txt');

  expect(genDiff(filepath1, filepath2, 'json')).toEqual(expected);
  expect(() => JSON.parse(genDiff(filepath1, filepath2, 'json'))).not.toThrow();
});





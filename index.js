import fs from 'node:fs';
import path from 'node:path';
import parse from './src/parsers.js';
import buildDiff from './src/buildDiff.js';
import format from './src/formatters/index.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const getFormat = (filepath) => path.extname(filepath).slice(1);
const readFile = (filepath) => fs.readFileSync(getFullPath(filepath), 'utf-8');

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = parse(readFile(filepath1), getFormat(filepath1));
  const data2 = parse(readFile(filepath2), getFormat(filepath2));

  const diff = buildDiff(data1, data2);
  return format(diff, formatName);
};

export default genDiff;




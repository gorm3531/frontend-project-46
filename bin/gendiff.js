#!/usr/bin/env node

import { parseArgs } from 'node:util';

const options = {
  version: {
    type: 'boolean',
    short: 'V',
  },
  help: {
    type: 'boolean',
    short: 'h',
  },
};

const { values } = parseArgs({ options });

if (values.version) {
  console.log('1.0.0');
  process.exit(0);
}

if (values.help) {
  console.log(`Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command`);
  process.exit(0);
}

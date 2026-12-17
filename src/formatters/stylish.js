import _ from 'lodash';

const getIndent = (depth, spacesCount = 4) => ' '.repeat(depth * spacesCount - 2);
const getBracketIndent = (depth, spacesCount = 4) => ' '.repeat((depth - 1) * spacesCount);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return `${value}`;
  }

  const lines = Object
    .entries(value)
    .map(([key, val]) => `${getIndent(depth + 1)}  ${key}: ${stringify(val, depth + 1)}`);

  return `{\n${lines.join('\n')}\n${getBracketIndent(depth + 1)}}`;
};

const formatStylish = (diff) => {
  const iter = (tree, depth) => {
    const lines = tree.flatMap((node) => {
      switch (node.type) {
        case 'added':
          return `${getIndent(depth)}+ ${node.key}: ${stringify(node.value, depth)}`;
        case 'deleted':
          return `${getIndent(depth)}- ${node.key}: ${stringify(node.value, depth)}`;
        case 'changed':
          return [
            `${getIndent(depth)}- ${node.key}: ${stringify(node.oldValue, depth)}`,
            `${getIndent(depth)}+ ${node.key}: ${stringify(node.newValue, depth)}`,
          ];
        case 'unchanged':
          return `${getIndent(depth)}  ${node.key}: ${stringify(node.value, depth)}`;
        case 'nested':
          return `${getIndent(depth)}  ${node.key}: {\n${iter(node.children, depth + 1)}\n${getBracketIndent(depth + 1)}}`;
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return `{\n${iter(diff, 1)}\n}`;
};

export default formatStylish;


import _ from 'lodash';

const stringifyValue = (value) => {
  if (_.isObject(value) && value !== null) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const formatPlain = (diff) => {
  const iter = (tree, ancestry) => {
    const lines = tree.flatMap((node) => {
      const propertyPath = [...ancestry, node.key].join('.');

      switch (node.type) {
        case 'added':
          return `Property '${propertyPath}' was added with value: ${stringifyValue(node.value)}`;
        case 'deleted':
          return `Property '${propertyPath}' was removed`;
        case 'changed':
          return `Property '${propertyPath}' was updated. From ${stringifyValue(node.oldValue)} to ${stringifyValue(node.newValue)}`;
        case 'nested':
          return iter(node.children, [...ancestry, node.key]);
        case 'unchanged':
          return [];
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return iter(diff, []);
};

export default formatPlain;

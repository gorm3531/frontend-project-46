const formatStylish = (diff) => {
  const lines = diff.flatMap((node) => {
    switch (node.type) {
      case 'added':
        return `  + ${node.key}: ${node.value}`;
      case 'deleted':
        return `  - ${node.key}: ${node.value}`;
      case 'changed':
        return [
          `  - ${node.key}: ${node.oldValue}`,
          `  + ${node.key}: ${node.newValue}`,
        ];
      case 'unchanged':
        return `    ${node.key}: ${node.value}`;
      default:
        throw new Error(`Unknown node type: '${node.type}'!`);
    }
  });

  return `{\n${lines.join('\n')}\n}`;
};

export default formatStylish;

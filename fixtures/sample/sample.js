function countReady(labels) {
  return labels.filter((label) => label === 'READY').length;
}

const labels = ['READY', 'BLOCKED', 'READY'];
console.log(`ready=${countReady(labels)}`);

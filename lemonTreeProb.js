function numberOfLemons(numberOfGates) {
  let lemons = 1;

  for (let i = 0; i < numberOfGates; i++) {
    lemons = (lemons + 1) * 2;
  }

  return lemons;
}

console.log(numberOfLemons(4));
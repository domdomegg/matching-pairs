// See https://math.stackexchange.com/a/794813
function makeRounds(n) {
  // Validate input
  if (n < 0 || n % 2 !== 0) {
    throw new Error('n must be a positive even integer');
  }

  // Initialize arrays
  const arr1 = [];
  const arr2 = [];
  if (n > 0) {
    for (let i = 1; i <= n / 2; i++) {
      arr1.push(i);
    }
    for (let i = n / 2 + 1; i <= n; i++) {
      arr2.push(i);
    }
  }
  const rounds = []

  // Process arrays
  for (let i = 0; i < n - 1; i++) {
    const pairs = arr1.map((x, idx) => [x, arr2[idx]].sort((a, b) => a - b));
    rounds.push(pairs);

    // Rotate arr1 right once
    arr1.unshift(arr1.pop());

    // Rotate arr2 left once
    arr2.push(arr2.shift());

    // Swap last two elements of arr2
    [arr2[arr2.length - 1], arr2[arr2.length - 2]] = [arr2[arr2.length - 2], arr2[arr2.length - 1]];

    // Swap second last in arr2 with first in arr1
    [arr1[0], arr2[arr2.length - 2]] = [arr2[arr2.length - 2], arr1[0]];
  }

  return rounds;
}

/**
 * @param {[number, number][][]} rounds
 */
function stringifyRounds(rounds) {
  let s = '';
  rounds.forEach((pairs, index) => {
    s += (`  Round #${index + 1}\n`);
    pairs.forEach(([p1, p2]) => {
      s += (`    ${p1},${p2}\n`);
    });
  });
  return s;
}

console.log('4 people:')
console.log(stringifyRounds(makeRounds(4)))

console.log('6 people:')
console.log(stringifyRounds(makeRounds(6)))

console.log('8 people:')
console.log(stringifyRounds(makeRounds(8)))

console.log('10 people:')
console.log(stringifyRounds(makeRounds(10)))

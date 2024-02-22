# matching-pairs

Generates a round-robin schedule of pairings: given `n` people (where `n` is even), it produces `n - 1` rounds where each round pairs everyone up, and every person is paired with every other person exactly once across all rounds.

Useful for things like 1:1 rotations, speed-networking, or pair programming rotations.

Based on the approach described in [this Math StackExchange answer](https://math.stackexchange.com/a/794813).

## Usage

```sh
node index.js
```

This prints example schedules for 4, 6, 8 and 10 people, e.g.:

```
4 people:
  Round #1
    1,3
    2,4
  Round #2
    2,3
    1,4
  Round #3
    1,2
    3,4
```

To use it in your own code, call `makeRounds(n)`, which returns an array of rounds, each an array of `[a, b]` pairs.

## License

MIT

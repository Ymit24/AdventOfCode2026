const input = (await Bun.file('real.txt').text()).split("\n").filter((x) => x).map((x) => [...x]);
console.log(input)

function day3part1(grid: string[][]) {
  const height = grid.length;
  const width = grid[0]!.length;

  console.log(width, height);

  let found = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (grid[y]![x] === '#') {
        const lengthCandidates = grid[y]!
          .slice(x + 1)
          .map((v, i) => [v, i + x])
          .filter(([v, _]) => v === '#')
          .map(([_, i]) => i - x + 1);

        // console.log(y, ',', x, ' candidates:', lengthCandidates)
        const squares = lengthCandidates.filter((candidate) => (
          (y + candidate < height && grid[y + candidate]![x] === '#') && (y + candidate < height && x + candidate < width && grid[y + candidate]![x + candidate] === '#')
        ));

        // console.log('of ', lengthCandidates.length, ' candidates, ', squares.length, ' were valid.');

        found += squares.length;
      }
    }
  }

  return found;
}

console.log(day3part1(input));

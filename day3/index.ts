const input = (await Bun.file('real.txt').text()).split("\n").filter((x) => x).map((x) => [...x]);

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

        const squares = lengthCandidates.filter((candidate) => (
          (y + candidate < height && grid[y + candidate]![x] === '#') && (y + candidate < height && x + candidate < width && grid[y + candidate]![x + candidate] === '#')
        ));

        found += squares.length;
      }
    }
  }

  return found;
}


function day3part2(grid: string[][]) {
  const height = grid.length;
  const width = grid[0]!.length;

  const isHash = (x: number, y: number) => y >= 0 && y < height && x >= 0 && x < width && grid[y]![x] === '#';

  let found = 0;

  const hashCells = grid
    .flatMap(
      (row, y) => row.map((cell, x) => ({ cell, x, y }))
    )
    .filter(({ cell }) => cell === '#');

  const canConsiderCell = (x: number, y: number, currentIndex: number) => hashCells.findIndex(({ x: xx, y: yy }) => xx == x && yy == y) > currentIndex;

  hashCells.map(({ _, x, y }, index) => {
    hashCells.slice(index + 1).map(({ x: xx, y: yy }) => {
      const dx = xx - x;
      const dy = yy - y;

      const candidateX = x - Math.abs(dy);
      const candidateY = y + Math.abs(dx);
      if (isHash(candidateX, candidateY) && canConsiderCell(candidateX, candidateY, index)) {
        const candidateX2 = candidateX + dx;
        const candidateY2 = candidateY + dy;
        if (candidateX2 > candidateX && isHash(candidateX2, candidateY2) && canConsiderCell(candidateX2, candidateY2, index)) {
          found += 1;
        }
      }

    })
  });

  return found;
}

// console.log(day3part1(input));
console.log(day3part2(input));

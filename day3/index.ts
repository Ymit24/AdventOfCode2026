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


function day3part2(grid: string[][]) {
  const height = grid.length;
  const width = grid[0]!.length;

  console.log(width, height);

  const isHash = (x: number, y: number) => y >= 0 && y < height && x >= 0 && x < width && grid[y]![x] === '#';

  let found = 0;

  const hashCells = grid
    .flatMap(
      (row, y) => row.map((cell, x) => ({ cell, x, y }))
    )
    .filter(({ cell }) => cell === '#');

  console.log('hash cells: ', hashCells.length, hashCells)

  const canConsiderCell = (x: number, y: number, currentIndex: number) => hashCells.findIndex(({ x: xx, y: yy }) => xx == x && yy == y) > currentIndex;

  hashCells.map(({ _, x, y }, index) => {
    console.log('x:', x, 'y:', y);
    hashCells.slice(index + 1).map(({ x: xx, y: yy }) => {
      console.log('\tnext hash cell at ', xx, ', ', yy)
      const dx = xx - x;
      const dy = yy - y;

      console.log('\tdx:', dx, 'dy:', dy)

      const candidateX = x - Math.abs(dy);
      const candidateY = y + Math.abs(dx);
      console.log('\tchecking candidate at ', candidateX, ',', candidateY);
      if (isHash(candidateX, candidateY) && canConsiderCell(candidateX, candidateY, index)) {
        const candidateX2 = candidateX + dx;
        const candidateY2 = candidateY + dy;
        console.log('\tfound hash! possible square!, checking next: ', candidateX2, candidateY2);
        if (candidateX2 > candidateX && isHash(candidateX2, candidateY2) && canConsiderCell(candidateX2, candidateY2, index)) {
          console.log('\t\tfound a square!')
          found += 1;
        }
      }

    })
  });

  return found;
}

// console.log(day3part1(input));
console.log(day3part2(input));

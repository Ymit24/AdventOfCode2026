export type Cell = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

export type Constraint = {
  slot: number;
  cell: Cell;
}

export function parseCell(cell: string) {
  if (cell == 'r' || cell == 'o' || cell == 'y' || cell == 'g' || cell == 'b' || cell == 'v') { return cell; }
  return null;
}

export function parseConstraints(input: string) {
  return [...input]
    .map((val, slot) => ({ cell: parseCell(val), slot } as Constraint))
    .filter(({ cell }) => cell != null);
}

export function computeMinimumPossibleNumberOfInstructions(constraints: Constraint[]) {
  return new Set(constraints.map(({ cell }) => cell)).keys().toArray().length || 1;
}

export function instructionLengthIsValid(constraints: Constraint[], instructionLength: number) {
  const mappings = constraints.map(({ cell, slot }) => ({ cell, slot: slot % instructionLength }));

  let reservations = new Map();
  for (const { cell, slot } of mappings) {
    if (!reservations.has(slot)) {
      reservations.set(slot, cell);
    } else {
      if (reservations.get(slot) !== cell) { return false; }
    }
  }

  return true;

  return mappings.length == new Set(mappings).keys().toArray().length;
}

export function computeMinimumNeededInstructions(constraints: Constraint[]) {
  const minimum = computeMinimumPossibleNumberOfInstructions(constraints);
  for (let i = minimum; i < 10000; i++) {
    if (instructionLengthIsValid(constraints, i)) {
      return i;
    }
  }

  return null;
}

export function day4pt1(input: string) {
  return computeMinimumNeededInstructions(parseConstraints(input))
}

const realInput = await (Bun.file('real.txt').text()) as string;

const lines = realInput.split("\n").filter((x) => x);

console.log("Part 1:", lines.reduce((a, line) => a + day4pt1(line), 0));
console.log("Part 2:", day4pt1(lines.join("").trim()));

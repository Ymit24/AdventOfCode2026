export function day1(input: string): number {
  const lines = input.split("\n");

  const occurences = new Map<number, number>();

  for (const line of lines) {
    const id = Number.parseInt(line);
    if (!occurences.has(id)) {
      occurences.set(id, 1);
    } else {
      occurences.set(id, occurences.get(id)! + 1);
    }
  }

  const N = 3;
  const topOccurences: [number, number][] = Array.from({ length: N }, (_, __) => ([0, 0]));

  occurences.values().toArray().forEach((value, index) => {
    for (let i = 0; i < topOccurences.length; i++) {
      if (value > topOccurences[i]![1]) {
        for (let j = topOccurences.length - 1; j > i; j--) {
          topOccurences[j] = topOccurences[j - 1]!;
        }
        topOccurences[i] = [occurences.keys().toArray()[index]!, value];
        break;
      }
    }
  });

  return topOccurences.map((x) => x[0]).reduce((a, b) => a * b, 1)
}


export function day1pt2(input: string): number {
  const lines = input.split("\n");

  const occurences = new Map<number, number>();

  for (const line of lines) {
    const id = Number.parseInt(line);
    if (!occurences.has(id)) {
      occurences.set(id, 1);
    } else {
      occurences.set(id, occurences.get(id)! + 1);
    }
  }

  const N = 3;
  const topOccurences: [number, number][] = Array.from({ length: N }, (_, __) => ([0, 999]));

  occurences.values().toArray().forEach((value, index) => {
    if (Number.isNaN(occurences.keys().toArray()[index]!)) { return; }
    for (let i = 0; i < topOccurences.length; i++) {
      if (value < topOccurences[i]![1]) {
        for (let j = topOccurences.length - 1; j > i; j--) {
          topOccurences[j] = topOccurences[j - 1]!;
        }
        topOccurences[i] = [occurences.keys().toArray()[index]!, value];
        break;
      }
    }
  });


  return topOccurences.map((x) => x[0]).reduce((a, b) => a * b, 1)
}

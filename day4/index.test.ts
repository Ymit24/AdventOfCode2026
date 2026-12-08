import { expect, test } from "bun:test";
import { computeMinimumNeededInstructions, computeMinimumPossibleNumberOfInstructions, instructionLengthIsValid, parseCell, parseConstraints, type Constraint } from "./index";

test("parseCell parses ? correct", () => { expect(parseCell('?')).toBe(null); })
const cases = "roygbv";
[...cases].forEach((sample) => {
  test(`parseCell parses ${sample} correct`, () => { expect(parseCell(sample)).toBe(sample); })
});

test("parseConstraints parses ? constraint", () => {
  const result = parseConstraints("?");
  expect(result).toStrictEqual([])
});

test("parseConstraints parses 'rr' constraint correctly", () => {
  const result = parseConstraints("rr");
  expect(result).toStrictEqual([{ cell: 'r', slot: 0 }, { cell: 'r', slot: 1 }])
});

test("parseConstraints parses ?roygbv? constraint", () => {
  const result = parseConstraints("?roygbv?");
  const expected: Constraint[] = [
    { slot: 1, cell: 'r' },
    { slot: 2, cell: 'o' },
    { slot: 3, cell: 'y' },
    { slot: 4, cell: 'g' },
    { slot: 5, cell: 'b' },
    { slot: 6, cell: 'v' },
  ];
  expect(result).toStrictEqual(expected)
});

[["r", 1], ["rr", 1], ["rg", 2], ["r?v", 2], ["r??g?b", 3]].forEach(([scenario, expected], index) => {
  test(`computeMinimumPossibleNumberOfInstructions works for scenario ${index}`, () => {
    const result = computeMinimumPossibleNumberOfInstructions(parseConstraints(scenario as string));

    expect(result).toBe(expected);
  })
});


[["r", 1, true], ["rr", 1, true], ["rg", 1, false], ["r?v", 3, true]].forEach(([scenario, length, expected]) => {
  expect(instructionLengthIsValid(parseConstraints(scenario as string), length as number)).toBe(expected);
});

[["r", 1], ["rr", 1], ["r?", 1], ["o??v???y", 5], ["rgr", 2], ["?rv", 2], ["??bg?v??", 4], ["??b?????", 1], ["???", 1], ["rgbrgbrgbr", 3]].forEach(([scenario, length], index) => {
  test(`computeMinimumNeededInstructions works for scenario ${index}`, () => {
    expect(computeMinimumNeededInstructions(parseConstraints(scenario as string))).toBe(length);
  });
});

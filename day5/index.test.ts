import { test, expect } from 'bun:test';
import { evaluate, type Button } from '.';

const cases: { btns: Button[], expected: number }[] = [
  { btns: [{ kind: 'lit', value: 1 }], expected: 1 },
  { btns: [{ kind: 'lit', value: 1 }, { kind: 'mult', value: 2 }], expected: 2 },
  { btns: [{ kind: 'lit', value: 4 }, { kind: 'div', value: 2 }], expected: 2 },
  { btns: [{ kind: 'lit', value: 42 }, { kind: 'repl', value: 4, otherValue: 3 }], expected: 32 },
]

cases.forEach(({ btns, expected }, index) => {
  test(`evaluate works for case ${index}`, () => {
    expect(evaluate(btns)).toBe(expected);
  })
})

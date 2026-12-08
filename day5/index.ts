console.log("Hello via Bun!");

export type ButtonKind = 'lit' | 'mult' | 'div' | 'repl' | 'oct' | 'bkspc';

export type Button = {
  kind: ButtonKind;
  value: number;
  otherValue?: number;
}

export function evaluate(buttons: Button[]) {
  return buttons.reduce((acc, { kind, value, otherValue }) => {
    switch (kind) {
      case 'lit':
        return Number.parseInt(acc.toString() + value.toString());
      case 'mult':
        return acc * value;
      case 'div':
        return acc / value;
      case 'repl':
        return Number.parseInt(acc.toString().replace(value.toString(), otherValue!.toString()));
      case 'oct':
        return Number.parseInt(acc.toString(), 8);
      case 'bkspc':
        const a = acc.toString();
        return Number.parseInt(a.slice(0, a.length - 1));
      default:
        return 0;
    }
  }, 0)
}

const instructions = "roygbv";

const realInput = "vbrvvbbvvrrbrgrgbvvvogobborbvbrggvvgrvbbvgbbbrrvbvbrgvvbrrbgbvbrovvvvoovvbvgorvvbvgbrbvbbrbrgrrrovvorbgrgbrvbvrrrvvvvrobbvrvborrrvbvrvvvorvrgbrbbbgvobbvvvgbobbggbggrrgbovogogvovogrogrvrgvbogbrgbgvorrboggvvvbvvggvvgggvbvorbrbvbvgbrrrvvbvbbgvvvbvbgbobgbgbvvrgroovrvbgbbrbrgbvvogvrrbgbbrvvvoorrrbbrgrgvggvvoovvgvogvbbgbvrvvvgrrbvbrovogbvvovgbgorbrggbrrbrvbrovbvvbrvorgvvrbgvvvoorbbgrvbbbrbrbbgvrrorvvrrbbbovgvrbvbrgbvbbvrvggrbovgbvvrvvvvovbvvorrrvvggogrbbvgbvovggbbgbrrvgrvvrrbovvrrbvvrvgvorobgvbobgrbggvvvbvgbggbrvvoovgbgvvrgrbvvvrrbborbbororvgvbbrrvvbbogrrvvbvobbrbbrvvbvvovvovbovbrbrgbgvbrgrvovvvvrgorrbgbbrgbbbbgrrbgrorrborvvbovovrbgogbgvbvbrrggrvbrbovrbvvrbrovgbgogvbovrrvrgbgrvvvrbggovbbbobbgogrvoovrgrrbobgvrbbbrvrbogbrrvbrovgggggbrovrbvvrbrrbgbvvbvorvbovgbgrgobobrobvvvgbggvboovrrvvbbbgbrvrbbvbbrbgrrbvvvbgvggoborvbbvboobgbbvbogbrrovoobbgvbrvgvborrgrrvvvbovovobrrbovgrvbrgvvgvvbovrgvobvrrvbrgbobbvvbbrgrorvrobbrbbvogbrvbbbvrgrovbvgvvoobobgogoogbbobggrbvrgvvrgbvvbvbgvbobroobobrbvrvbvrbgggovogvrgrbgrovrrvvbbgrrrgbvgrbobbv";

function countTo(instruction: string, instructionPointer: number): number {
  if (instructions[instructionPointer] === instruction) { return instructions.length; }
  let counter = 0;
  while (instructions[instructionPointer] !== instruction) {
    instructionPointer = (instructionPointer + 1) % instructions.length
    counter++;
  }
  return counter;
}

function evaluate(program: string): number {
  let instructionPointer = 0;

  return [...program].map((x) => {
    const counter = countTo(x, instructionPointer); instructionPointer += counter; return counter;
  }).reduce((a, b) => a + b);
}

function getOptions(program: string) {
  return new Set([...program])
}

function chooseInstruction(program: string, instructionPointer: number): [string, number] {
  const options = getOptions(program.slice(instructionPointer));
  const optionValues: [string, number][] = [...options.values()].map((option) => [option, countTo(option, instructions.indexOf(program[instructionPointer - 1]!))]);
  const [bestOption, distance] = optionValues.sort((a, b) => b[1] - a[1])[0]!;

  return [bestOption, distance];
}

function setCharAt(str: string, index: number, char: string): string {
  return str.slice(0, index) + char + str.slice(index + 1);
}

function swapInstructions(program: string, instructionPointer: number, choosenInstruction: string) {
  const swapFrom = [...program.slice(instructionPointer)].indexOf(choosenInstruction) + instructionPointer;
  const original = program[instructionPointer]!;

  program = setCharAt(program, instructionPointer, choosenInstruction);
  program = setCharAt(program, swapFrom, original);
  return program;
}

function rearrange(program: string): string {
  const startingOptions = getOptions(program);
  const bestStartingOption = [...startingOptions].sort((a, b) => instructions.indexOf(a) - instructions.indexOf(b))
  program = swapInstructions(program, 0, bestStartingOption[0]!);
  for (let i = 1; i < program.length; i++) {
    const [choice] = chooseInstruction(program, i);
    program = swapInstructions(program, i, choice);
  }
  return program;
}

function part2(program: string) {
  return evaluate(rearrange(program));
}


console.log("Part 1", evaluate(realInput));
console.log("Part 2", part2(realInput));

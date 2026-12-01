import { expect, test } from "bun:test";
import { day1, day1pt2 } from "./day1";

test("day1 sample works", async () => {
  const data = Bun.file("./sample.txt");
  const content = await data.text();
  expect(day1(content)).toBe(186276)
})

test("day1 real works", async () => {
  const data = Bun.file("./real.txt");
  const content = await data.text();
  expect(day1(content)).toBe(82169685)
})


test("day1 part 2 sample works", async () => {
  const data = Bun.file("./sample.txt");
  const content = await data.text();
  expect(day1pt2(content)).toBe(193050)
})

test("day1 part 2 real works", async () => {
  const data = Bun.file("./real.txt");
  const content = await data.text();
  expect(day1pt2(content)).toBe(201179790)
})

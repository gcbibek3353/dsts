import { describe, it, expect } from "vitest";
import Deque from "../src/Deque.js";

describe("Deque", () => {
  it("starts empty", () => {
    const dq = new Deque<number>();
    expect(dq.isEmpty()).toBe(true);
    expect(dq.size()).toBe(0);
    expect(dq.peekFront()).toBeUndefined();
    expect(dq.peekBack()).toBeUndefined();
    expect(dq.removeFront()).toBeUndefined();
    expect(dq.removeBack()).toBeUndefined();
  });

  it("addBack / removeFront behaves like a FIFO queue", () => {
    const dq = new Deque<number>();
    dq.addBack(1);
    dq.addBack(2);
    dq.addBack(3);
    expect(dq.toArray()).toEqual([1, 2, 3]);
    expect(dq.removeFront()).toBe(1);
    expect(dq.removeFront()).toBe(2);
    expect(dq.removeFront()).toBe(3);
    expect(dq.isEmpty()).toBe(true);
  });

  it("addBack / removeBack behaves like a LIFO stack", () => {
    const dq = new Deque<number>();
    dq.addBack(1);
    dq.addBack(2);
    dq.addBack(3);
    expect(dq.removeBack()).toBe(3);
    expect(dq.removeBack()).toBe(2);
    expect(dq.removeBack()).toBe(1);
    expect(dq.isEmpty()).toBe(true);
  });

  it("addFront prepends", () => {
    const dq = new Deque<number>();
    dq.addFront(1);
    dq.addFront(2);
    dq.addFront(3);
    expect(dq.toArray()).toEqual([3, 2, 1]);
  });

  it("mixes both ends correctly", () => {
    const dq = new Deque<number>();
    dq.addBack(1);   // [1]
    dq.addFront(0);  // [0, 1]
    dq.addBack(2);   // [0, 1, 2]
    dq.addFront(-1); // [-1, 0, 1, 2]
    expect(dq.toArray()).toEqual([-1, 0, 1, 2]);
    expect(dq.peekFront()).toBe(-1);
    expect(dq.peekBack()).toBe(2);
    expect(dq.size()).toBe(4);
    expect(dq.removeFront()).toBe(-1);
    expect(dq.removeBack()).toBe(2);
    expect(dq.toArray()).toEqual([0, 1]);
  });

  it("keeps head/tail consistent when drained and re-filled", () => {
    const dq = new Deque<number>();
    dq.addBack(1);
    expect(dq.removeBack()).toBe(1);
    expect(dq.isEmpty()).toBe(true);
    expect(dq.peekFront()).toBeUndefined();
    expect(dq.peekBack()).toBeUndefined();
    dq.addFront(5);
    expect(dq.peekFront()).toBe(5);
    expect(dq.peekBack()).toBe(5);

    // drain from the front this time
    const dq2 = new Deque<number>();
    dq2.addFront(9);
    expect(dq2.removeFront()).toBe(9);
    dq2.addBack(7);
    expect(dq2.peekFront()).toBe(7);
    expect(dq2.peekBack()).toBe(7);
  });

  it("clear empties the deque", () => {
    const dq = Deque.from([1, 2, 3]);
    dq.clear();
    expect(dq.isEmpty()).toBe(true);
    expect(dq.size()).toBe(0);
    expect(dq.toArray()).toEqual([]);
  });

  it("is iterable front-to-back", () => {
    const dq = Deque.from([1, 2, 3]);
    expect([...dq]).toEqual([1, 2, 3]);
    const seen: number[] = [];
    for (const v of dq) seen.push(v);
    expect(seen).toEqual([1, 2, 3]);
  });

  it("static from builds from any iterable", () => {
    expect(Deque.from(new Set([1, 2, 3])).toArray()).toEqual([1, 2, 3]);
    expect(Deque.from("ab").toArray()).toEqual(["a", "b"]);
  });
});

import { describe, it, expect } from "vitest";
import PriorityQueue from "../src/PriorityQueue.js";

/** Drain a queue into an array in dequeue order. */
function drain<T>(pq: PriorityQueue<T>): T[] {
  const out: T[] = [];
  while (!pq.isEmpty()) out.push(pq.dequeue()!);
  return out;
}

describe("PriorityQueue", () => {
  it("starts empty", () => {
    const pq = new PriorityQueue<number>();
    expect(pq.isEmpty()).toBe(true);
    expect(pq.size()).toBe(0);
    expect(pq.peek()).toBeUndefined();
    expect(pq.dequeue()).toBeUndefined();
  });

  it("defaults to a min-priority-queue for numbers", () => {
    const pq = new PriorityQueue<number>();
    for (const v of [10, 5, 15, 3, 8, 1]) pq.enqueue(v);
    expect(pq.size()).toBe(6);
    expect(pq.peek()).toBe(1);
    expect(drain(pq)).toEqual([1, 3, 5, 8, 10, 15]);
  });

  it("works with a natural ordering on strings", () => {
    const pq = new PriorityQueue<string>();
    for (const v of ["banana", "apple", "cherry"]) pq.enqueue(v);
    expect(drain(pq)).toEqual(["apple", "banana", "cherry"]);
  });

  it("supports a custom (max-first) comparator", () => {
    const pq = new PriorityQueue<number>((a, b) => b - a);
    for (const v of [10, 5, 15, 3, 8, 1]) pq.enqueue(v);
    expect(pq.peek()).toBe(15);
    expect(drain(pq)).toEqual([15, 10, 8, 5, 3, 1]);
  });

  it("orders objects by a keyed comparator", () => {
    interface Task { name: string; priority: number; }
    const pq = new PriorityQueue<Task>((a, b) => a.priority - b.priority);
    pq.enqueue({ name: "low", priority: 5 });
    pq.enqueue({ name: "high", priority: 1 });
    pq.enqueue({ name: "mid", priority: 3 });
    expect(drain(pq).map((t) => t.name)).toEqual(["high", "mid", "low"]);
  });

  it("handles duplicate priorities", () => {
    const pq = new PriorityQueue<number>();
    for (const v of [2, 1, 2, 1, 3]) pq.enqueue(v);
    expect(drain(pq)).toEqual([1, 1, 2, 2, 3]);
  });

  it("peek does not remove the head", () => {
    const pq = new PriorityQueue<number>();
    pq.enqueue(4);
    pq.enqueue(2);
    expect(pq.peek()).toBe(2);
    expect(pq.size()).toBe(2);
  });

  it("clear empties the queue", () => {
    const pq = PriorityQueue.from([1, 2, 3]);
    pq.clear();
    expect(pq.isEmpty()).toBe(true);
    expect(pq.toArray()).toEqual([]);
  });

  it("is iterable (internal heap order)", () => {
    const pq = new PriorityQueue<number>();
    pq.enqueue(3);
    pq.enqueue(1);
    pq.enqueue(2);
    expect([...pq].length).toBe(3);
    expect([...pq]).toEqual(pq.toArray());
  });

  describe("static from", () => {
    it("builds from an iterable with default ordering", () => {
      const pq = PriorityQueue.from([5, 3, 8, 1]);
      expect(drain(pq)).toEqual([1, 3, 5, 8]);
    });

    it("builds from an iterable with a custom comparator", () => {
      const pq = PriorityQueue.from([5, 3, 8, 1], (a, b) => b - a);
      expect(drain(pq)).toEqual([8, 5, 3, 1]);
    });
  });
});

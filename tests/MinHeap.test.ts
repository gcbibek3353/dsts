import { describe, it, expect } from "vitest";
import MinHeap from "../src/MinHeap.js";

/** Drain a heap into a sorted array via repeated getMin. */
function drain(heap: MinHeap): number[] {
  const out: number[] = [];
  while (!heap.isEmpty()) out.push(heap.getMin()!);
  return out;
}

/** Assert the array satisfies the min-heap property. */
function isMinHeap(arr: number[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < arr.length && arr[i]! > arr[left]!) return false;
    if (right < arr.length && arr[i]! > arr[right]!) return false;
  }
  return true;
}

describe("MinHeap", () => {
  it("starts empty", () => {
    const heap = new MinHeap();
    expect(heap.isEmpty()).toBe(true);
    expect(heap.size()).toBe(0);
    expect(heap.peek()).toBeUndefined();
    expect(heap.getMin()).toBeUndefined();
  });

  it("insert maintains the heap property and size", () => {
    const heap = new MinHeap();
    for (const v of [10, 5, 15, 3, 8]) heap.insert(v);
    expect(heap.size()).toBe(5);
    expect(heap.peek()).toBe(3);
    expect(isMinHeap(heap.toArray())).toBe(true);
  });

  it("getMin extracts in ascending order", () => {
    const heap = new MinHeap();
    for (const v of [10, 5, 15, 3, 8, 1, 20]) heap.insert(v);
    expect(drain(heap)).toEqual([1, 3, 5, 8, 10, 15, 20]);
    expect(heap.isEmpty()).toBe(true);
  });

  it("handles duplicate values", () => {
    const heap = new MinHeap();
    for (const v of [5, 1, 5, 1, 3]) heap.insert(v);
    expect(drain(heap)).toEqual([1, 1, 3, 5, 5]);
  });

  it("peek does not remove the minimum", () => {
    const heap = new MinHeap();
    heap.insert(4);
    heap.insert(2);
    expect(heap.peek()).toBe(2);
    expect(heap.size()).toBe(2);
  });

  it("clear empties the heap", () => {
    const heap = new MinHeap();
    heap.insert(1);
    heap.insert(2);
    heap.clear();
    expect(heap.isEmpty()).toBe(true);
    expect(heap.size()).toBe(0);
    expect(heap.toArray()).toEqual([]);
    expect(heap.peek()).toBeUndefined();
  });

  it("is iterable (internal heap order)", () => {
    const heap = new MinHeap();
    heap.insert(3);
    heap.insert(1);
    heap.insert(2);
    expect([...heap]).toEqual(heap.toArray());
    expect([...heap].length).toBe(3);
  });

  describe("static heapify", () => {
    it("builds a valid heap from an array", () => {
      const heap = MinHeap.heapify([5, 3, 8, 1, 9, 2]);
      expect(heap.size()).toBe(6);
      expect(heap.peek()).toBe(1);
      expect(isMinHeap(heap.toArray())).toBe(true);
      expect(drain(heap)).toEqual([1, 2, 3, 5, 8, 9]);
    });

    it("handles an empty array", () => {
      const heap = MinHeap.heapify([]);
      expect(heap.isEmpty()).toBe(true);
    });

    it("does not alias the source array", () => {
      const source = [3, 1, 2];
      const heap = MinHeap.heapify(source);
      heap.getMin();
      expect(source).toEqual([3, 1, 2]);
    });
  });
});

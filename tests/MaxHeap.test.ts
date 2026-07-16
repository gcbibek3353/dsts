import { describe, it, expect } from "vitest";
import MaxHeap from "../src/MaxHeap.js";

/** Drain a heap into a descending array via repeated getMax. */
function drain(heap: MaxHeap): number[] {
  const out: number[] = [];
  while (!heap.isEmpty()) out.push(heap.getMax()!);
  return out;
}

/** Assert the array satisfies the max-heap property. */
function isMaxHeap(arr: number[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < arr.length && arr[i]! < arr[left]!) return false;
    if (right < arr.length && arr[i]! < arr[right]!) return false;
  }
  return true;
}

describe("MaxHeap", () => {
  it("starts empty", () => {
    const heap = new MaxHeap();
    expect(heap.isEmpty()).toBe(true);
    expect(heap.size()).toBe(0);
    expect(heap.peek()).toBeUndefined();
    expect(heap.getMax()).toBeUndefined();
  });

  it("insert maintains the heap property and size", () => {
    const heap = new MaxHeap();
    for (const v of [10, 5, 15, 3, 8]) heap.insert(v);
    expect(heap.size()).toBe(5);
    expect(heap.peek()).toBe(15);
    expect(isMaxHeap(heap.toArray())).toBe(true);
  });

  it("getMax extracts in descending order", () => {
    const heap = new MaxHeap();
    for (const v of [10, 5, 15, 3, 8, 1, 20]) heap.insert(v);
    expect(drain(heap)).toEqual([20, 15, 10, 8, 5, 3, 1]);
    expect(heap.isEmpty()).toBe(true);
  });

  it("handles duplicate values", () => {
    const heap = new MaxHeap();
    for (const v of [5, 1, 5, 1, 3]) heap.insert(v);
    expect(drain(heap)).toEqual([5, 5, 3, 1, 1]);
  });

  it("peek does not remove the maximum", () => {
    const heap = new MaxHeap();
    heap.insert(4);
    heap.insert(2);
    expect(heap.peek()).toBe(4);
    expect(heap.size()).toBe(2);
  });

  it("clear empties the heap", () => {
    const heap = new MaxHeap();
    heap.insert(1);
    heap.insert(2);
    heap.clear();
    expect(heap.isEmpty()).toBe(true);
    expect(heap.toArray()).toEqual([]);
  });

  it("is iterable (internal heap order)", () => {
    const heap = new MaxHeap();
    heap.insert(1);
    heap.insert(3);
    heap.insert(2);
    expect([...heap]).toEqual(heap.toArray());
    expect([...heap].length).toBe(3);
  });

  describe("static heapify", () => {
    it("builds a valid heap from an array", () => {
      const heap = MaxHeap.heapify([5, 3, 8, 1, 9, 2]);
      expect(heap.size()).toBe(6);
      expect(heap.peek()).toBe(9);
      expect(isMaxHeap(heap.toArray())).toBe(true);
      expect(drain(heap)).toEqual([9, 8, 5, 3, 2, 1]);
    });

    it("handles an empty array", () => {
      expect(MaxHeap.heapify([]).isEmpty()).toBe(true);
    });

    it("does not alias the source array", () => {
      const source = [1, 3, 2];
      const heap = MaxHeap.heapify(source);
      heap.getMax();
      expect(source).toEqual([1, 3, 2]);
    });
  });
});

class MaxHeap {
  heap: number[] = [];

  size(): number { return this.heap.length; }

  isEmpty(): boolean { return this.heap.length === 0; }

  peek(): number | undefined { return this.heap[0]; }

  clear() { this.heap = []; }

  insert(val: number) {
    this.heap.push(val);
    this.bubbleUp();
  }

  bubbleUp() {
    let index = this.heap.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.heap[parent]! >= this.heap[index]!) break;
      [this.heap[parent], this.heap[index]] = [this.heap[index]!, this.heap[parent]!];
      index = parent;
    }
  }

  getMax(): number | undefined {
    if (!this.heap.length) return undefined;
    const max = this.heap[0];
    const end = this.heap.pop()!;
    if (this.heap.length) {
      this.heap[0] = end;
      this.bubbleDownFrom(0);
    }
    return max;
  }

  // Copy in internal heap order (not sorted). Use getMax repeatedly for sorted output.
  toArray(): number[] { return [...this.heap]; }

  *[Symbol.iterator](): Iterator<number> {
    yield* this.heap;
  }

  // Build a heap from an array in O(n) instead of n inserts of O(log n).
  static heapify(values: number[]): MaxHeap {
    const heap = new MaxHeap();
    heap.heap = [...values];
    for (let i = Math.floor(heap.heap.length / 2) - 1; i >= 0; i--) {
      heap.bubbleDownFrom(i);
    }
    return heap;
  }

  private bubbleDownFrom(start: number) {
    let index = start;
    const length = this.heap.length;
    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let largest = index;
      if (left < length && this.heap[left]! > this.heap[largest]!) largest = left;
      if (right < length && this.heap[right]! > this.heap[largest]!) largest = right;
      if (largest === index) break;
      [this.heap[index], this.heap[largest]] = [this.heap[largest]!, this.heap[index]!];
      index = largest;
    }
  }
}

export default MaxHeap;

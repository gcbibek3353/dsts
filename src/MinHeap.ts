class MinHeap {
  heap: number[] = [];

  size(): number { return this.heap.length; }

  isEmpty(): boolean { return this.heap.length === 0; }

  peek(): number | undefined { return this.heap[0]; }

  clear() { this.heap = []; this.heap.length = 0; }

  insert(val: number) {
    this.heap.push(val);
    this.bubbleUp();
  }

  bubbleUp() {
    let index = this.heap.length - 1;
    while (index > 0) {
      let parent = Math.floor((index - 1) / 2);
      if (this.heap[parent]! <= this.heap[index]!) break;
      [this.heap[parent], this.heap[index]] = [this.heap[index]!, this.heap[parent]!];
      index = parent;
    }
  }

  getMin(): number | undefined {
    if (!this.heap.length) return undefined;
    const min = this.heap[0];
    const end = this.heap.pop()!;
    if (this.heap.length) {
      this.heap[0] = end;
      this.bubbleDown();
    }
    return min;
  }

  bubbleDown() {
    let index = 0;
    const length = this.heap.length;
    const element = this.heap[0]!;
    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let swap: number | null = null;

      if (left < length && this.heap[left]! < element) swap = left;
      if (right < length && this.heap[right]! < (swap === null ? element : this.heap[left]!)) swap = right;
      if (swap === null) break;

      [this.heap[index], this.heap[swap]] = [this.heap[swap]!, this.heap[index]!];
      index = swap;
    }
  }

  // Copy in internal heap order (not sorted). Use getMin repeatedly for sorted output.
  toArray(): number[] { return [...this.heap]; }

  *[Symbol.iterator](): Iterator<number> {
    yield* this.heap;
  }

  // Build a heap from an array in O(n) instead of n inserts of O(log n).
  static heapify(values: number[]): MinHeap {
    const heap = new MinHeap();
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
      let smallest = index;
      if (left < length && this.heap[left]! < this.heap[smallest]!) smallest = left;
      if (right < length && this.heap[right]! < this.heap[smallest]!) smallest = right;
      if (smallest === index) break;
      [this.heap[index], this.heap[smallest]] = [this.heap[smallest]!, this.heap[index]!];
      index = smallest;
    }
  }
}

export default MinHeap;
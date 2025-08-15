class MinHeap {
  heap: number[] = [];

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

  extractMin(): number | undefined {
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
}

export default MinHeap;
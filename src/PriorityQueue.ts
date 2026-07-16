type Comparator<T> = (a: T, b: T) => number;

// Default: natural ascending order. The element that compares "smallest"
// is dequeued first (a min-priority-queue). Pass a custom comparator to change
// the ordering — e.g. (a, b) => b - a for a max-priority-queue.
function defaultComparator<T>(a: T, b: T): number {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

class PriorityQueue<T> {
    private heap: T[] = [];
    private compare: Comparator<T>;

    constructor(comparator: Comparator<T> = defaultComparator) {
        this.compare = comparator;
    }

    size(): number { return this.heap.length; }

    isEmpty(): boolean { return this.heap.length === 0; }

    peek(): T | undefined { return this.heap[0]; }

    clear() { this.heap = []; }

    enqueue(value: T) {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    }

    dequeue(): T | undefined {
        if (!this.heap.length) return undefined;
        const top = this.heap[0];
        const end = this.heap.pop()!;
        if (this.heap.length) {
            this.heap[0] = end;
            this.bubbleDown(0);
        }
        return top;
    }

    // Copy in internal heap order (not sorted). Use dequeue repeatedly for ordered output.
    toArray(): T[] { return [...this.heap]; }

    *[Symbol.iterator](): Iterator<T> {
        yield* this.heap;
    }

    static from<T>(iterable: Iterable<T>, comparator?: Comparator<T>): PriorityQueue<T> {
        const pq = new PriorityQueue<T>(comparator);
        for (const value of iterable) pq.enqueue(value);
        return pq;
    }

    private bubbleUp(start: number) {
        let index = start;
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);
            if (this.compare(this.heap[parent]!, this.heap[index]!) <= 0) break;
            [this.heap[parent], this.heap[index]] = [this.heap[index]!, this.heap[parent]!];
            index = parent;
        }
    }

    private bubbleDown(start: number) {
        let index = start;
        const length = this.heap.length;
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            let smallest = index;
            if (left < length && this.compare(this.heap[left]!, this.heap[smallest]!) < 0) smallest = left;
            if (right < length && this.compare(this.heap[right]!, this.heap[smallest]!) < 0) smallest = right;
            if (smallest === index) break;
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest]!, this.heap[index]!];
            index = smallest;
        }
    }
}

export default PriorityQueue;
export type { Comparator };

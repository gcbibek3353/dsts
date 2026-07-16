class QueueNode<T> {
  value: T;
  next: QueueNode<T> | null = null;
  constructor(value: T) { this.value = value; }
}

class Queue<T> {
  private head: QueueNode<T> | null = null;
  private tail: QueueNode<T> | null = null;
  private _size = 0;

  size(): number { return this._size; }

  offer(value: T) {
    const node = new QueueNode(value);
    this._size++;
    if (!this.tail) { this.head = this.tail = node; return; }
    this.tail.next = node;
    this.tail = node;
  }

  poll(): T | undefined {
    if (!this.head) return undefined;
    const val = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    this._size--;
    return val;
  }

  peek(): T | undefined { return this.head?.value; }
  isEmpty(): boolean { return this._size === 0; }

  clear() {
    this.head = this.tail = null;
    this._size = 0;
  }

  // Front of the queue first.
  toArray(): T[] {
    const out: T[] = [];
    for (const value of this) out.push(value);
    return out;
  }

  *[Symbol.iterator](): Iterator<T> {
    let curr = this.head;
    while (curr) {
      yield curr.value;
      curr = curr.next;
    }
  }
}

export default Queue;

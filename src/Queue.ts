class QueueNode<T> {
  value: T;
  next: QueueNode<T> | null = null;
  constructor(value: T) { this.value = value; }
}

class Queue<T> {
  private head: QueueNode<T> | null = null;
  private tail: QueueNode<T> | null = null;

  enqueue(value: T) {
    const node = new QueueNode(value);
    if (!this.tail) { this.head = this.tail = node; return; }
    this.tail.next = node;
    this.tail = node;
  }

  dequeue(): T | undefined {
    if (!this.head) return undefined;
    const val = this.head.value;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    return val;
  }

  peek(): T | undefined { return this.head?.value; }
  isEmpty(): boolean { return !this.head; }
}

export default Queue;

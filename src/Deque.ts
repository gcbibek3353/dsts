class DequeNode<T> {
  value: T;
  prev: DequeNode<T> | null = null;
  next: DequeNode<T> | null = null;
  constructor(value: T) { this.value = value; }
}

class Deque<T> {
  private head: DequeNode<T> | null = null;
  private tail: DequeNode<T> | null = null;
  private _size = 0;

  size(): number { return this._size; }

  isEmpty(): boolean { return this._size === 0; }

  addFront(value: T) {
    const node = new DequeNode(value);
    this._size++;
    if (!this.head) { this.head = this.tail = node; return; }
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
  }

  addBack(value: T) {
    const node = new DequeNode(value);
    this._size++;
    if (!this.tail) { this.head = this.tail = node; return; }
    node.prev = this.tail;
    this.tail.next = node;
    this.tail = node;
  }

  removeFront(): T | undefined {
    if (!this.head) return undefined;
    const value = this.head.value;
    this.head = this.head.next;
    if (this.head) this.head.prev = null;
    else this.tail = null;
    this._size--;
    return value;
  }

  removeBack(): T | undefined {
    if (!this.tail) return undefined;
    const value = this.tail.value;
    this.tail = this.tail.prev;
    if (this.tail) this.tail.next = null;
    else this.head = null;
    this._size--;
    return value;
  }

  peekFront(): T | undefined { return this.head?.value; }
  peekBack(): T | undefined { return this.tail?.value; }

  clear() {
    this.head = this.tail = null;
    this._size = 0;
  }

  // Front to back.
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

  static from<T>(iterable: Iterable<T>): Deque<T> {
    const deque = new Deque<T>();
    for (const value of iterable) deque.addBack(value);
    return deque;
  }
}

export default Deque;
export { DequeNode };

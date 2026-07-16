class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;
  constructor(value: T) { this.value = value; }
}

class LinkedList<T> {
  head: ListNode<T> | null = null;
  private _size = 0;

  size(): number { return this._size; }

  isEmpty(): boolean { return this._size === 0; }

  insertAtHead(value: T) {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
    this._size++;
  }

  insertAtTail(value: T) {
    const node = new ListNode(value);
    this._size++;
    if (!this.head) { this.head = node; return; }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = node;
  }

  insertAt(index: number, value: T) {
    if (index <= 0 || !this.head) { this.insertAtHead(value); return; }
    if (index >= this._size) { this.insertAtTail(value); return; }
    let prev = this.head;
    for (let i = 0; i < index - 1; i++) prev = prev.next!;
    const node = new ListNode(value);
    node.next = prev.next;
    prev.next = node;
    this._size++;
  }

  removeHead(): T | undefined {
    if (!this.head) return undefined;
    const value = this.head.value;
    this.head = this.head.next;
    this._size--;
    return value;
  }

  deleteValue(value: T) {
    if (!this.head) return;
    if (this.head.value === value) { this.head = this.head.next; this._size--; return; }
    let curr = this.head;
    while (curr.next && curr.next.value !== value) curr = curr.next;
    if (curr.next) { curr.next = curr.next.next; this._size--; }
  }

  find(value: T): ListNode<T> | null {
    let curr = this.head;
    while (curr) {
      if (curr.value === value) return curr;
      curr = curr.next;
    }
    return null;
  }

  contains(value: T): boolean {
    return this.find(value) !== null;
  }

  reverse() {
    let prev: ListNode<T> | null = null;
    let curr = this.head;
    while (curr) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;
  }

  clear() {
    this.head = null;
    this._size = 0;
  }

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

  static from<T>(iterable: Iterable<T>): LinkedList<T> {
    const list = new LinkedList<T>();
    for (const value of iterable) list.insertAtTail(value);
    return list;
  }
}

export default LinkedList;
export { ListNode };

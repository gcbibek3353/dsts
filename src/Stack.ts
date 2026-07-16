import LinkedList from "./LinkedList.js";

class Stack<T> {
  private list = new LinkedList<T>();

  push(value: T) { this.list.insertAtHead(value); }
  pop(): T | undefined { return this.list.removeHead(); }
  peek(): T | undefined { return this.list.head?.value; }
  isEmpty(): boolean { return this.list.isEmpty(); }

  size(): number { return this.list.size(); }

  clear() { this.list.clear(); }

  // Top of the stack first.
  toArray(): T[] { return this.list.toArray(); }

  [Symbol.iterator](): Iterator<T> { return this.list[Symbol.iterator](); }
}

export default Stack;

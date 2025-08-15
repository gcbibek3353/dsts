import LinkedList from "./LinkedList.js";

class Stack<T> {
  private list = new LinkedList<T>();

  push(value: T) { this.list.insertAtHead(value); }
  pop(): T | undefined {
    if (!this.list.head) return undefined;
    const val = this.list.head.value;
    this.list.head = this.list.head.next;
    return val;
  }
  peek(): T | undefined { return this.list.head?.value; }
  isEmpty(): boolean { return !this.list.head; }
}

export default Stack;
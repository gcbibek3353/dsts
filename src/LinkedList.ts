class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;
  constructor(value: T) { this.value = value; }
}

class LinkedList<T> {
  head: ListNode<T> | null = null;

  insertAtHead(value: T) {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
  }

  insertAtTail(value: T) {
    const node = new ListNode(value);
    if (!this.head) { this.head = node; return; }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = node;
  }

  deleteValue(value: T) {
    if (!this.head) return;
    if (this.head.value === value) { this.head = this.head.next; return; }
    let curr = this.head;
    while (curr.next && curr.next.value !== value) curr = curr.next;
    if (curr.next) curr.next = curr.next.next;
  }
}

export default LinkedList;
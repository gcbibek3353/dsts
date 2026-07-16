import { describe, it, expect } from "vitest";
import LinkedList, { ListNode } from "../src/LinkedList.js";

describe("LinkedList", () => {
  it("starts empty", () => {
    const list = new LinkedList<number>();
    expect(list.size()).toBe(0);
    expect(list.isEmpty()).toBe(true);
    expect(list.head).toBeNull();
    expect(list.toArray()).toEqual([]);
  });

  it("insertAtHead prepends and updates size", () => {
    const list = new LinkedList<number>();
    list.insertAtHead(1);
    list.insertAtHead(2);
    expect(list.toArray()).toEqual([2, 1]);
    expect(list.size()).toBe(2);
    expect(list.isEmpty()).toBe(false);
  });

  it("insertAtTail appends and updates size", () => {
    const list = new LinkedList<number>();
    list.insertAtTail(1);
    list.insertAtTail(2);
    expect(list.toArray()).toEqual([1, 2]);
    expect(list.size()).toBe(2);
  });

  describe("insertAt", () => {
    it("inserts in the middle", () => {
      const list = LinkedList.from([1, 2, 3]);
      list.insertAt(1, 9);
      expect(list.toArray()).toEqual([1, 9, 2, 3]);
      expect(list.size()).toBe(4);
    });

    it("treats index <= 0 as head", () => {
      const list = LinkedList.from([1, 2]);
      list.insertAt(-5, 0);
      expect(list.toArray()).toEqual([0, 1, 2]);
    });

    it("treats index >= size as tail", () => {
      const list = LinkedList.from([1, 2]);
      list.insertAt(99, 3);
      expect(list.toArray()).toEqual([1, 2, 3]);
    });

    it("inserts into an empty list", () => {
      const list = new LinkedList<number>();
      list.insertAt(5, 1);
      expect(list.toArray()).toEqual([1]);
      expect(list.size()).toBe(1);
    });
  });

  describe("removeHead", () => {
    it("removes and returns the head", () => {
      const list = LinkedList.from([1, 2, 3]);
      expect(list.removeHead()).toBe(1);
      expect(list.toArray()).toEqual([2, 3]);
      expect(list.size()).toBe(2);
    });

    it("returns undefined when empty", () => {
      const list = new LinkedList<number>();
      expect(list.removeHead()).toBeUndefined();
      expect(list.size()).toBe(0);
    });
  });

  describe("deleteValue", () => {
    it("deletes the head value", () => {
      const list = LinkedList.from([1, 2, 3]);
      list.deleteValue(1);
      expect(list.toArray()).toEqual([2, 3]);
      expect(list.size()).toBe(2);
    });

    it("deletes a middle value", () => {
      const list = LinkedList.from([1, 2, 3]);
      list.deleteValue(2);
      expect(list.toArray()).toEqual([1, 3]);
      expect(list.size()).toBe(2);
    });

    it("deletes only the first occurrence", () => {
      const list = LinkedList.from([1, 2, 2, 3]);
      list.deleteValue(2);
      expect(list.toArray()).toEqual([1, 2, 3]);
      expect(list.size()).toBe(3);
    });

    it("is a no-op for a missing value", () => {
      const list = LinkedList.from([1, 2, 3]);
      list.deleteValue(99);
      expect(list.toArray()).toEqual([1, 2, 3]);
      expect(list.size()).toBe(3);
    });

    it("is a no-op on an empty list", () => {
      const list = new LinkedList<number>();
      list.deleteValue(1);
      expect(list.size()).toBe(0);
    });
  });

  describe("find / contains", () => {
    it("finds an existing node", () => {
      const list = LinkedList.from([1, 2, 3]);
      const node = list.find(2);
      expect(node).toBeInstanceOf(ListNode);
      expect(node?.value).toBe(2);
      expect(node?.next?.value).toBe(3);
    });

    it("returns null when missing", () => {
      const list = LinkedList.from([1, 2, 3]);
      expect(list.find(99)).toBeNull();
      expect(list.contains(99)).toBe(false);
    });

    it("contains is true for a present value", () => {
      const list = LinkedList.from([1, 2, 3]);
      expect(list.contains(2)).toBe(true);
    });
  });

  describe("reverse", () => {
    it("reverses a multi-element list", () => {
      const list = LinkedList.from([1, 2, 3]);
      list.reverse();
      expect(list.toArray()).toEqual([3, 2, 1]);
      expect(list.head?.value).toBe(3);
    });

    it("handles empty and single-element lists", () => {
      const empty = new LinkedList<number>();
      empty.reverse();
      expect(empty.toArray()).toEqual([]);

      const single = LinkedList.from([1]);
      single.reverse();
      expect(single.toArray()).toEqual([1]);
    });
  });

  it("clear empties the list", () => {
    const list = LinkedList.from([1, 2, 3]);
    list.clear();
    expect(list.size()).toBe(0);
    expect(list.isEmpty()).toBe(true);
    expect(list.head).toBeNull();
    expect(list.toArray()).toEqual([]);
  });

  it("is iterable with for...of and spread", () => {
    const list = LinkedList.from([1, 2, 3]);
    expect([...list]).toEqual([1, 2, 3]);
    const collected: number[] = [];
    for (const v of list) collected.push(v);
    expect(collected).toEqual([1, 2, 3]);
  });

  it("static from builds from any iterable", () => {
    expect(LinkedList.from(new Set([1, 2, 3])).toArray()).toEqual([1, 2, 3]);
    expect(LinkedList.from("ab").toArray()).toEqual(["a", "b"]);
  });
});

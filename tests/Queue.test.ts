import { describe, it, expect } from "vitest";
import Queue from "../src/Queue.js";

describe("Queue", () => {
  it("starts empty", () => {
    const queue = new Queue<number>();
    expect(queue.isEmpty()).toBe(true);
    expect(queue.size()).toBe(0);
    expect(queue.peek()).toBeUndefined();
    expect(queue.poll()).toBeUndefined();
  });

  it("offer/poll follows FIFO order", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.offer(2);
    queue.offer(3);
    expect(queue.size()).toBe(3);
    expect(queue.poll()).toBe(1);
    expect(queue.poll()).toBe(2);
    expect(queue.poll()).toBe(3);
    expect(queue.isEmpty()).toBe(true);
  });

  it("peek returns the front without removing", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.offer(2);
    expect(queue.peek()).toBe(1);
    expect(queue.size()).toBe(2);
  });

  it("can re-fill after being drained (tail reset)", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.poll();
    expect(queue.isEmpty()).toBe(true);
    queue.offer(2);
    queue.offer(3);
    expect(queue.peek()).toBe(2);
    expect(queue.toArray()).toEqual([2, 3]);
  });

  it("size stays correct across offer and poll", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.offer(2);
    queue.poll();
    expect(queue.size()).toBe(1);
    queue.poll();
    expect(queue.size()).toBe(0);
    queue.poll();
    expect(queue.size()).toBe(0);
  });

  it("clear empties the queue", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.offer(2);
    queue.clear();
    expect(queue.isEmpty()).toBe(true);
    expect(queue.size()).toBe(0);
    expect(queue.toArray()).toEqual([]);
  });

  it("toArray and iteration yield front-first", () => {
    const queue = new Queue<number>();
    queue.offer(1);
    queue.offer(2);
    queue.offer(3);
    expect(queue.toArray()).toEqual([1, 2, 3]);
    expect([...queue]).toEqual([1, 2, 3]);
  });
});

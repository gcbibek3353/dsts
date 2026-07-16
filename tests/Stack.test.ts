import { describe, it, expect } from "vitest";
import Stack from "../src/Stack.js";

describe("Stack", () => {
  it("starts empty", () => {
    const stack = new Stack<number>();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
    expect(stack.peek()).toBeUndefined();
    expect(stack.pop()).toBeUndefined();
  });

  it("push/pop follows LIFO order", () => {
    const stack = new Stack<string>();
    stack.push("a");
    stack.push("b");
    stack.push("c");
    expect(stack.size()).toBe(3);
    expect(stack.pop()).toBe("c");
    expect(stack.pop()).toBe("b");
    expect(stack.pop()).toBe("a");
    expect(stack.isEmpty()).toBe(true);
  });

  it("peek returns the top without removing", () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    expect(stack.peek()).toBe(2);
    expect(stack.size()).toBe(2);
  });

  it("size stays correct across push and pop", () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    stack.pop();
    expect(stack.size()).toBe(1);
    stack.pop();
    expect(stack.size()).toBe(0);
    // popping past empty does not underflow
    stack.pop();
    expect(stack.size()).toBe(0);
  });

  it("clear empties the stack", () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    stack.clear();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
    expect(stack.toArray()).toEqual([]);
  });

  it("toArray and iteration yield top-first", () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    stack.push(3);
    expect(stack.toArray()).toEqual([3, 2, 1]);
    expect([...stack]).toEqual([3, 2, 1]);
  });
});

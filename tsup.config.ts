import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    LinkedList: "src/LinkedList.ts",
    Stack: "src/Stack.ts",
    Queue: "src/Queue.ts",
    Deque: "src/Deque.ts",
    MinHeap: "src/MinHeap.ts",
    MaxHeap: "src/MaxHeap.ts",
    PriorityQueue: "src/PriorityQueue.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  outDir: "dist",
});

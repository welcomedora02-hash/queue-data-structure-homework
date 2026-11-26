class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    if (this.isEmpty()) {
      return "Queue is empty";
    }

    return this.items.shift();
  }

  peek() {
    if (this.isEmpty()) {
      return "Queue is empty";
    }

    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  printQueue() {
    console.log(this.items.join(" <- "));
  }
}

const queue = new Queue();

console.log("Queue created:", queue.isEmpty());
queue.enqueue("Apple");
queue.enqueue("Banana");
queue.enqueue("Orange");

console.log("Queue:");
queue.printQueue();

console.log("Front item:", queue.peek());
console.log("Removed item:", queue.dequeue());
console.log("Queue after dequeue:");
queue.printQueue();

console.log("Is queue empty:", queue.isEmpty());
console.log("Queue size:", queue.size());

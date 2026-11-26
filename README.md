# Queue Data Structure Homework

A **queue** is a linear data structure that follows the **FIFO** principle: First In, First Out. The first item added is the first item removed.

## Operations

- `enqueue(item)` - Add an item to the end of the queue
- `dequeue()` - Remove and return the item at the front
- `peek()` - Return the front item without removing it
- `isEmpty()` - Return `true` if the queue contains no items
- `size()` - Return the number of items in the queue

## Run the Example

```bash
node queue.js
```

## Example

```javascript
const queue = new Queue();
queue.enqueue("Apple");
queue.enqueue("Banana");

console.log(queue.peek());    // Apple
console.log(queue.dequeue()); // Apple
console.log(queue.size());    // 1
```

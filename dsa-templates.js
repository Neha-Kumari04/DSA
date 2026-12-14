/**
 * Essential DSA Templates in JavaScript
 * Run `node dsa-templates.js` to execute the self-tests.
 */

// 1. O(1) Queue (avoids O(n) Array.prototype.shift)
class Queue {
  constructor() {
    this.items = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(val) {
    this.items[this.tail++] = val;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const val = this.items[this.head];
    delete this.items[this.head++];
    return val;
  }

  peek() {
    return this.items[this.head];
  }

  get size() {
    return this.tail - this.head;
  }

  isEmpty() {
    return this.size === 0;
  }
}

// 2. Generic Heap (Min-Heap by default; pass `(a, b) => b - a` for Max-Heap)
class Heap {
  constructor(compare = (a, b) => a - b) {
    this.data = [];
    this.compare = compare;
  }

  get size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];
  }

  push(val) {
    this.data.push(val);
    this._bubbleUp(this.data.length - 1);
  }

  pop() {
    if (this.data.length === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this._sinkDown(0);
    }
    return top;
  }

  _bubbleUp(idx) {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (this.compare(this.data[idx], this.data[parent]) < 0) {
        [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
        idx = parent;
      } else {
        break;
      }
    }
  }

  _sinkDown(idx) {
    const n = this.data.length;
    while (true) {
      let best = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;

      if (left < n && this.compare(this.data[left], this.data[best]) < 0) best = left;
      if (right < n && this.compare(this.data[right], this.data[best]) < 0) best = right;

      if (best !== idx) {
        [this.data[idx], this.data[best]] = [this.data[best], this.data[idx]];
        idx = best;
      } else {
        break;
      }
    }
  }
}

// 3. Union-Find (Disjoint Set Union) with Path Compression & Union by Rank
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
    this.components = n;
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rx = this.find(x);
    const ry = this.find(y);
    if (rx === ry) return false;

    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry;
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx;
    } else {
      this.parent[ry] = rx;
      this.rank[rx]++;
    }
    this.components--;
    return true;
  }
}

// 4. Trie (Prefix Tree)
class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  search(word) {
    const node = this._traverse(word);
    return Boolean(node && node.isEnd);
  }

  startsWith(prefix) {
    return Boolean(this._traverse(prefix));
  }

  _traverse(str) {
    let node = this.root;
    for (const ch of str) {
      if (!node.children.has(ch)) return null;
      node = node.children.get(ch);
    }
    return node;
  }
}

// 5. Common LeetCode Node Definitions
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// --- Self-tests ---
if (require.main === module) {
  const assert = require('assert');

  // Queue test
  const q = new Queue();
  q.enqueue(10);
  q.enqueue(20);
  assert.strictEqual(q.dequeue(), 10);
  assert.strictEqual(q.peek(), 20);
  assert.strictEqual(q.size, 1);

  // Min-Heap & Max-Heap test
  const minHeap = new Heap();
  [5, 1, 3, 2, 4].forEach((n) => minHeap.push(n));
  assert.strictEqual(minHeap.pop(), 1);
  assert.strictEqual(minHeap.pop(), 2);

  const maxHeap = new Heap((a, b) => b - a);
  [5, 1, 3, 2, 4].forEach((n) => maxHeap.push(n));
  assert.strictEqual(maxHeap.pop(), 5);

  // UnionFind test
  const uf = new UnionFind(4);
  assert.strictEqual(uf.union(0, 1), true);
  assert.strictEqual(uf.union(1, 2), true);
  assert.strictEqual(uf.union(0, 2), false);
  assert.strictEqual(uf.components, 2);

  // Trie test
  const trie = new Trie();
  trie.insert('apple');
  assert.strictEqual(trie.search('apple'), true);
  assert.strictEqual(trie.search('app'), false);
  assert.strictEqual(trie.startsWith('app'), true);

  console.log('All DSA template checks passed!');
}

module.exports = { Queue, Heap, UnionFind, Trie, ListNode, TreeNode };

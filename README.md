# DSA in JavaScript: Basic to Advanced Roadmap

A clean, phase-by-phase guide to mastering **Data Structures & Algorithms in JavaScript** for technical interviews and LeetCode-style problem solving.

---

## Roadmap Overview

| Phase | Focus Area | Goal |
| :--- | :--- | :--- |
| **Phase 0** | JavaScript & Big-O Foundations | Avoid hidden `O(n^2)` traps in JS |
| **Phase 1** | Linear Data Structures & Core Patterns | Master the patterns behind ~60% of interviews |
| **Phase 2** | Searching, Sorting & Backtracking | Solve search-space and decision-tree problems |
| **Phase 3** | Trees, Heaps & Tries | Handle hierarchical data and priority queues |
| **Phase 4** | Graphs & Shortest Paths | Navigate networks, dependencies, and grids |
| **Phase 5** | Dynamic Programming & Greedy | Break down optimization problems |
| **Phase 6** | Bit Manipulation, Design & Advanced Trees | Cover senior-level and edge-case topics |

> **Tip:** Check off `[x]` as you solve each problem. Use [dsa-templates.js](./dsa-templates.js) for `Queue`, `Heap`, `UnionFind`, `Trie`, `ListNode`, and `TreeNode`.

---

## Phase 0: JavaScript & Complexity Foundations

Before jumping into LeetCode, understand how JavaScript behaves under the hood so your code stays fast.

### Chapter 0.1 — Time & Space Complexity (Big-O)

- **Core Concepts:** Best / Average / Worst case, Amortized time, Auxiliary space vs. Input space, Recursion call-stack space.
- **JavaScript Time-Complexity Gotchas:**
  - `arr.push()` / `arr.pop()` → `O(1)` amortized
  - `arr.shift()` / `arr.unshift()` / `arr.splice()` → `O(n)` *(shifts every element in the array)*
  - `arr.slice()` / `[...arr]` → `O(n)`
  - `arr.sort()` → `O(n log n)` *(sorts alphabetically by default! Always pass `(a, b) => a - b` for numbers)*
  - `str += char` in a loop → prefer `arr.push(char)` + `arr.join('')` for large strings
  - `Object` vs `Map` & `Set` → `Map` and `Set` give clean `O(1)` average lookup without prototype-chain collisions (`__proto__`, `constructor`)

### Chapter 0.2 — JavaScript DSA Toolkit

- **Core Concepts:** `Map`, `Set`, `Math` helpers, `Infinity` / `-Infinity`, `Number.MAX_SAFE_INTEGER`, `BigInt`, Bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`), Node.js recursion limit (~10,000 stack frames).
- **Warm-up Exercises:**
  - [ ] Build a frequency counter using `Map`
  - [ ] Sort an array of objects by multiple keys
  - [ ] Create a 2D matrix safely with `Array.from({ length: rows }, () => Array(cols).fill(0))` *(never use `Array(rows).fill(Array(cols).fill(0))` because all rows share the same reference)*

---

## Phase 1: Linear Data Structures & Core Patterns

These patterns cover **~60%** of all coding interview questions.

### Chapter 1.1 — Arrays & Hashing
**Key Concepts:** Dynamic arrays, Hash maps/sets, Frequency counting, Prefix/Suffix products, In-place manipulation.

- **Easy**
  - [ ] Contains Duplicate (217)
  - [ ] Valid Anagram (242)
  - [ ] Two Sum (1)
  - [ ] Best Time to Buy and Sell Stock (121)
- **Medium**
  - [ ] Group Anagrams (49)
  - [ ] Top K Frequent Elements (347)
  - [ ] Product of Array Except Self (238)
  - [ ] Longest Consecutive Sequence (128)
  - [ ] Valid Sudoku (36)
  - [ ] Subarray Sum Equals K (560)
- **Hard**
  - [ ] First Missing Positive (41)

---

### Chapter 1.2 — Two Pointers
**Key Concepts:** Opposite-ends pointers, Same-direction (fast/slow) pointers, Partitioning.

- **Easy**
  - [ ] Valid Palindrome (125)
  - [ ] Move Zeroes (283)
  - [ ] Merge Sorted Array (88)
- **Medium**
  - [ ] Two Sum II - Input Array Is Sorted (167)
  - [ ] 3Sum (15)
  - [ ] Container With Most Water (11)
  - [ ] Sort Colors (75)
- **Hard**
  - [ ] Trapping Rain Water (42)

---

### Chapter 1.3 — Sliding Window
**Key Concepts:** Fixed-size window, Variable-size window (expand right, shrink left), Tracking window state with `Map` or a frequency array.

- **Easy**
  - [ ] Maximum Average Subarray I (643)
- **Medium**
  - [ ] Longest Substring Without Repeating Characters (3)
  - [ ] Longest Repeating Character Replacement (424)
  - [ ] Permutation in String (567)
  - [ ] Fruit Into Baskets (904)
  - [ ] Minimum Size Subarray Sum (209)
- **Hard**
  - [ ] Minimum Window Substring (76)
  - [ ] Sliding Window Maximum (239)

---

### Chapter 1.4 — Prefix Sum & Difference Arrays
**Key Concepts:** 1D & 2D prefix sums, Prefix sum + `Map`, Range updates with difference arrays.

- **Easy**
  - [ ] Range Sum Query - Immutable (303)
  - [ ] Find Pivot Index (724)
- **Medium**
  - [ ] Range Sum Query 2D - Immutable (304)
  - [ ] Contiguous Array (525)
  - [ ] Continuous Subarray Sum (523)

---

### Chapter 1.5 — Linked Lists
**Key Concepts:** Singly & Doubly linked lists, Dummy head node, Fast & slow pointers (Floyd's cycle detection), In-place reversal, Merge & partition.

- **Easy**
  - [ ] Reverse Linked List (206)
  - [ ] Merge Two Sorted Lists (21)
  - [ ] Linked List Cycle (141)
  - [ ] Middle of the Linked List (876)
- **Medium**
  - [ ] Reorder List (143)
  - [ ] Remove Nth Node From End of List (19)
  - [ ] Add Two Numbers (2)
  - [ ] Copy List with Random Pointer (138)
  - [ ] Linked List Cycle II (142)
  - [ ] Sort List (148)
- **Hard**
  - [ ] Merge k Sorted Lists (23)
  - [ ] Reverse Nodes in k-Group (25)

---

### Chapter 1.6 — Stacks, Queues & Monotonic Stack
**Key Concepts:** LIFO/FIFO, `O(1)` Queue in JS (use an index pointer or `Queue` class instead of `arr.shift()`), Monotonic increasing/decreasing stack, Expression evaluation.

- **Easy**
  - [ ] Valid Parentheses (20)
  - [ ] Implement Queue using Stacks (232)
- **Medium**
  - [ ] Min Stack (155)
  - [ ] Evaluate Reverse Polish Notation (150)
  - [ ] Daily Temperatures (739)
  - [ ] Asteroid Collision (735)
  - [ ] Car Fleet (853)
  - [ ] Decode String (394)
- **Hard**
  - [ ] Largest Rectangle in Histogram (84)
  - [ ] Basic Calculator (224)

---

## Phase 2: Searching, Sorting & Backtracking

### Chapter 2.1 — Binary Search & Binary Search on Answer
**Key Concepts:** Classic binary search, Lower/Upper bound (`left <= right` vs `left < right`), Rotated sorted arrays, Search-space reduction (Binary Search on Answer).

- **Easy**
  - [ ] Binary Search (704)
  - [ ] First Bad Version (278)
  - [ ] Search Insert Position (35)
- **Medium**
  - [ ] Search a 2D Matrix (74)
  - [ ] Koko Eating Bananas (875)
  - [ ] Find Minimum in Rotated Sorted Array (153)
  - [ ] Search in Rotated Sorted Array (33)
  - [ ] Capacity To Ship Packages Within D Days (1011)
  - [ ] Time Based Key-Value Store (981)
- **Hard**
  - [ ] Median of Two Sorted Arrays (4)
  - [ ] Split Array Largest Sum (410)

---

### Chapter 2.2 — Sorting Algorithms & Custom Comparators
**Key Concepts:** Merge Sort (and counting inversions), Quick Sort / Quickselect (`O(n)` average), Counting/Bucket/Radix Sort, Custom comparators.

- **Medium**
  - [ ] Sort an Array (912)
  - [ ] Kth Largest Element in an Array (215 - Quickselect)
  - [ ] Largest Number (179)
  - [ ] Top K Frequent Words (692)
- **Hard**
  - [ ] Count of Smaller Numbers After Self (315)

---

### Chapter 2.3 — Recursion & Backtracking
**Key Concepts:** Decision trees, Choose -> Explore -> Unchoose, Pruning, Skipping duplicates (sort + `if (i > start && nums[i] === nums[i - 1]) continue`).

- **Medium**
  - [ ] Subsets (78)
  - [ ] Subsets II (90)
  - [ ] Combination Sum (39)
  - [ ] Combination Sum II (40)
  - [ ] Permutations (46)
  - [ ] Letter Combinations of a Phone Number (17)
  - [ ] Generate Parentheses (22)
  - [ ] Palindrome Partitioning (131)
  - [ ] Word Search (79)
- **Hard**
  - [ ] N-Queens (51)
  - [ ] Sudoku Solver (37)

---

## Phase 3: Trees, Heaps & Tries

### Chapter 3.1 — Binary Trees (DFS & BFS)
**Key Concepts:** Preorder / Inorder / Postorder (recursive & iterative), Level-order traversal (BFS), Height / Depth / Diameter, Lowest Common Ancestor (LCA), Path sums, Serialization.

- **Easy**
  - [ ] Invert Binary Tree (226)
  - [ ] Maximum Depth of Binary Tree (104)
  - [ ] Same Tree (100)
  - [ ] Subtree of Another Tree (572)
  - [ ] Diameter of Binary Tree (543)
  - [ ] Balanced Binary Tree (110)
- **Medium**
  - [ ] Binary Tree Level Order Traversal (102)
  - [ ] Binary Tree Right Side View (199)
  - [ ] Count Good Nodes in Binary Tree (1448)
  - [ ] Lowest Common Ancestor of a Binary Tree (236)
  - [ ] Construct Binary Tree from Preorder and Inorder Traversal (105)
  - [ ] Path Sum III (437)
- **Hard**
  - [ ] Binary Tree Maximum Path Sum (124)
  - [ ] Serialize and Deserialize Binary Tree (297)

---

### Chapter 3.2 — Binary Search Trees (BST)
**Key Concepts:** BST property (inorder traversal = sorted order), Search / Insert / Delete, Validation, Range queries.

- **Easy**
  - [ ] Search in a Binary Search Tree (700)
  - [ ] Lowest Common Ancestor of a BST (235)
- **Medium**
  - [ ] Validate Binary Search Tree (98)
  - [ ] Kth Smallest Element in a BST (230)
  - [ ] Delete Node in a BST (450)
  - [ ] Insert into a Binary Search Tree (701)

---

### Chapter 3.3 — Heaps / Priority Queues
**Key Concepts:** Min-Heap & Max-Heap in JS *(JavaScript has no built-in Heap!)*, `heapify` `O(n)`, `push`/`pop` `O(log n)`, Top-K pattern, Two-Heaps pattern, K-way merge.

- **Easy**
  - [ ] Kth Largest Element in a Stream (703)
  - [ ] Last Stone Weight (1046)
- **Medium**
  - [ ] K Closest Points to Origin (973)
  - [ ] Kth Largest Element in an Array (215)
  - [ ] Task Scheduler (621)
  - [ ] Design Twitter (355)
  - [ ] Reorganize String (767)
- **Hard**
  - [ ] Find Median from Data Stream (295)
  - [ ] Merge k Sorted Lists (23)

---

### Chapter 3.4 — Tries (Prefix Trees)
**Key Concepts:** Trie node structure (`children` Map + `isEnd`), Prefix matching, Word search optimization, Bitwise Trie (for max XOR).

- **Medium**
  - [ ] Implement Trie (Prefix Tree) (208)
  - [ ] Design Add and Search Words Data Structure (211)
  - [ ] Search Suggestions System (1268)
- **Hard**
  - [ ] Word Search II (212)
  - [ ] Maximum XOR of Two Numbers in an Array (421)

---

## Phase 4: Graphs

### Chapter 4.1 — Graph Representation, DFS & BFS
**Key Concepts:** Adjacency List (`Map` / `Array`), Adjacency Matrix, Grids as graphs (4-dir / 8-dir), Connected components, Cycle detection, Multi-source BFS, Bipartite check.

- **Medium**
  - [ ] Number of Islands (200)
  - [ ] Max Area of Island (695)
  - [ ] Clone Graph (133)
  - [ ] Pacific Atlantic Water Flow (417)
  - [ ] Rotting Oranges (994)
  - [ ] Surrounded Regions (130)
  - [ ] Is Graph Bipartite? (785)
  - [ ] Shortest Path in Binary Matrix (1091)
- **Hard**
  - [ ] Word Ladder (127)
  - [ ] Shortest Path in a Grid with Obstacles Elimination (1293)

---

### Chapter 4.2 — Topological Sort (DAG)
**Key Concepts:** Kahn's Algorithm (BFS + in-degree array), DFS post-order cycle detection, Dependency resolution.

- **Medium**
  - [ ] Course Schedule (207)
  - [ ] Course Schedule II (210)
  - [ ] Find Eventual Safe States (802)
  - [ ] Minimum Height Trees (310)
- **Hard**
  - [ ] Alien Dictionary (269 - Premium / LintCode)

---

### Chapter 4.3 — Union-Find (Disjoint Set Union)
**Key Concepts:** Path compression, Union by rank/size, Dynamic connected components, Cycle detection.

- **Medium**
  - [ ] Number of Provinces (547)
  - [ ] Redundant Connection (684)
  - [ ] Accounts Merge (721)
  - [ ] Satisfiability of Equality Equations (990)
- **Hard**
  - [ ] Making A Large Island (827)
  - [ ] Swim in Rising Water (778)

---

### Chapter 4.4 — Shortest Paths & Minimum Spanning Tree (MST)
**Key Concepts:** Dijkstra's Algorithm (Min-Heap), Bellman-Ford (negative weights / K stops), Floyd-Warshall (all-pairs), Kruskal's & Prim's (MST).

- **Medium**
  - [ ] Network Delay Time (743)
  - [ ] Cheapest Flights Within K Stops (787)
  - [ ] Path With Minimum Effort (1631)
  - [ ] Min Cost to Connect All Points (1584)
- **Hard**
  - [ ] Reconstruct Itinerary (332)
  - [ ] Critical Connections in a Network (1192 - Tarjan's Bridges)

---

## Phase 5: Dynamic Programming & Greedy

### Chapter 5.1 — Greedy & Intervals
**Key Concepts:** Local optimal -> global optimal, Interval sorting (by start vs. end time), Sweep-line algorithm.

- **Medium**
  - [ ] Maximum Subarray (53 - Kadane's)
  - [ ] Jump Game (55)
  - [ ] Jump Game II (45)
  - [ ] Gas Station (134)
  - [ ] Merge Intervals (56)
  - [ ] Insert Interval (57)
  - [ ] Non-overlapping Intervals (435)
  - [ ] Meeting Rooms II (253)
- **Hard**
  - [ ] Candy (135)

---

### Chapter 5.2 — 1D Dynamic Programming
**Key Concepts:** Memoization (top-down) vs. Tabulation (bottom-up), State definition, Recurrence relation, Space optimization (`O(n)` -> `O(1)`).

- **Easy**
  - [ ] Climbing Stairs (70)
  - [ ] Min Cost Climbing Stairs (746)
- **Medium**
  - [ ] House Robber (198)
  - [ ] House Robber II (213)
  - [ ] Decode Ways (91)
  - [ ] Coin Change (322)
  - [ ] Maximum Product Subarray (152)
  - [ ] Word Break (139)
  - [ ] Longest Increasing Subsequence (300)

---

### Chapter 5.3 — 2D / Grid & Knapsack DP
**Key Concepts:** Grid paths, 0/1 Knapsack, Unbounded Knapsack, Subset sum.

- **Medium**
  - [ ] Unique Paths (62)
  - [ ] Unique Paths II (63)
  - [ ] Minimum Path Sum (64)
  - [ ] Partition Equal Subset Sum (416)
  - [ ] Target Sum (494)
  - [ ] Coin Change II (518)
  - [ ] Best Time to Buy and Sell Stock with Cooldown (309)

---

### Chapter 5.4 — String, Interval & Advanced DP
**Key Concepts:** LCS, Edit Distance, Palindromic substrings, Matrix Chain / Interval DP, Tree DP, Bitmask DP.

- **Medium**
  - [ ] Longest Common Subsequence (1143)
  - [ ] Longest Palindromic Substring (5)
  - [ ] Palindromic Substrings (647)
  - [ ] Edit Distance (72)
- **Hard**
  - [ ] Distinct Subsequences (115)
  - [ ] Regular Expression Matching (10)
  - [ ] Burst Balloons (312)
  - [ ] Longest Increasing Path in a Matrix (329)

---

## Phase 6: Advanced & Interview-Edge Topics

### Chapter 6.1 — Bit Manipulation & Math
**Key Concepts:** XOR tricks (`a ^ a = 0`), Checking/setting/clearing bits, Brian Kernighan's algorithm (`n & (n - 1)`), Fast exponentiation, GCD/LCM (Euclidean algorithm), Sieve of Eratosthenes.

- **Easy**
  - [ ] Single Number (136)
  - [ ] Number of 1 Bits (191)
  - [ ] Counting Bits (338)
  - [ ] Reverse Bits (190)
  - [ ] Missing Number (268)
- **Medium**
  - [ ] Sum of Two Integers (371)
  - [ ] Pow(x, n) (50)
  - [ ] Rotate Image (48)
  - [ ] Spiral Matrix (54)

---

### Chapter 6.2 — Data Structure Design *(Very Common in JS Interviews)*
**Key Concepts:** Combining `Map` + Doubly Linked Lists for `O(1)` operations, Designing caches and iterators.

- **Medium**
  - [ ] LRU Cache (146)
  - [ ] Insert Delete GetRandom O(1) (380)
  - [ ] Design Browser History (1472)
  - [ ] Design Underground System (1396)
- **Hard**
  - [ ] LFU Cache (460)
  - [ ] All O`one Data Structure (432)

---

### Chapter 6.3 — Segment Trees & Fenwick Trees (BIT) *(Competitive / Senior)*
**Key Concepts:** Range sum/min/max queries with point & range updates in `O(log n)`.

- **Medium**
  - [ ] Range Sum Query - Mutable (307)
- **Hard**
  - [ ] Count of Smaller Numbers After Self (315)
  - [ ] My Calendar III (732)

---

## How to Study Effectively

1. **Focus on Patterns, Not Memorization:** Spend 1–2 weeks per phase and learn *why* a pattern fits (e.g., *"contiguous subarray + condition"* -> Sliding Window).
2. **Practice JS Templates:** Code `Heap`, `UnionFind`, and `Trie` from scratch in under 5 minutes.
3. **Time-Box Practice:** Spend 25–30 minutes on a Medium problem before checking hints. Re-solve missed problems after 3 days and again after 2 weeks.
4. **Verify Templates Locally:**
   ```bash
   node dsa-templates.js
   ```

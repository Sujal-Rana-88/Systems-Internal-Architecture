# B-trees

A compact demo of a B-tree, the balanced search tree used by many databases for ordered indexes.

## How the code works
- Each node holds multiple keys so lookups and inserts happen in logarithmic time.
- `insert` uses `splitChild` to break full nodes before descending, keeping the tree balanced.
- `traverse` walks keys in order so the output is sorted.

## Run it
From the repository root:
`node databases/b-trees/BTrees.js`

The demo inserts a handful of numbers and prints them in order.

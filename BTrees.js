/* ============================================================
   ========================== B-TREE ==========================
   ============================================================ */

class BTreeNode {
  constructor(t, leaf) {
    this.t = t;                 // minimum degree
    this.leaf = leaf;
    this.keys = [];
    this.children = [];
  }
}

class BTree {
  constructor(t) {
    this.root = null;
    this.t = t;
  }

  traverse(node = this.root) {
    if (!node) return;

    let i;
    for (i = 0; i < node.keys.length; i++) {
      if (!node.leaf) this.traverse(node.children[i]);
      process.stdout.write(node.keys[i] + " ");
    }
    if (!node.leaf) this.traverse(node.children[i]);
  }

  splitChild(parent, i, y) {
    const t = this.t;
    const z = new BTreeNode(t, y.leaf);

    // Move last (t-1) keys to new node
    z.keys = y.keys.splice(t);
    const midKey = y.keys.pop();

    if (!y.leaf) {
      z.children = y.children.splice(t);
    }

    parent.children.splice(i + 1, 0, z);
    parent.keys.splice(i, 0, midKey);
  }

  insertNonFull(node, key) {
    let i = node.keys.length - 1;

    if (node.leaf) {
      node.keys.push(0);
      while (i >= 0 && key < node.keys[i]) {
        node.keys[i + 1] = node.keys[i];
        i--;
      }
      node.keys[i + 1] = key;
    } else {
      while (i >= 0 && key < node.keys[i]) i--;
      i++;

      if (node.children[i].keys.length === 2 * this.t - 1) {
        this.splitChild(node, i, node.children[i]);
        if (key > node.keys[i]) i++;
      }
      this.insertNonFull(node.children[i], key);
    }
  }

  insert(key) {
    if (!this.root) {
      this.root = new BTreeNode(this.t, true);
      this.root.keys.push(key);
      return;
    }

    if (this.root.keys.length === 2 * this.t - 1) {
      const s = new BTreeNode(this.t, false);
      s.children.push(this.root);
      this.splitChild(s, 0, this.root);

      const i = key > s.keys[0] ? 1 : 0;
      this.insertNonFull(s.children[i], key);
      this.root = s;
    } else {
      this.insertNonFull(this.root, key);
    }
  }
}

/* ============================================================
   ============================ DEMO ==========================
   ============================================================ */

console.log("---- B-TREE ----");
const btree = new BTree(2);
[10, 20, 5, 6, 12, 30, 7, 17].forEach(v => btree.insert(v));
btree.traverse();
console.log("\n");
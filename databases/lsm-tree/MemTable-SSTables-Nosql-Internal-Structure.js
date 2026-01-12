/* ============================================================
   ========================== LSM TREE ========================
   ============================================================ */

const fs = require("fs");
const path = require("path");

class LSMTree {
  constructor(threshold = 4, walFile = "wal.log") {
    this.memTable = new Map();
    this.sstables = [];
    this.threshold = threshold;
    this.walFile = path.join(__dirname, walFile);

    this.recover();
  }

  writeWAL(key, value) {
    fs.appendFileSync(this.walFile, JSON.stringify({ key, value }) + "\n");
  }

  put(key, value) {
    // 1) Write to WAL first
    this.writeWAL(key, value);

    // 2) Then memtable
    this.memTable.set(key, value);

    if (this.memTable.size >= this.threshold) {
      this.flush();
    }
  }

  flush() {
    const sstable = new Map([...this.memTable].sort((a, b) => a[0] - b[0]));
    this.sstables.push(sstable);
    this.memTable.clear();

    // 3) Clear WAL after flush
    fs.writeFileSync(this.walFile, "");
  }

  recover() {
    if (!fs.existsSync(this.walFile)) return;

    const raw = fs.readFileSync(this.walFile, "utf-8").trim();
    if (!raw) return;

    const lines = raw.split("\n");
    for (const line of lines) {
      if (!line) continue;
      const { key, value } = JSON.parse(line);
      this.memTable.set(key, value);
    }
  }

  get(key) {
    if (this.memTable.has(key)) return this.memTable.get(key);

    for (let i = this.sstables.length - 1; i >= 0; i--) {
      if (this.sstables[i].has(key)) {
        return this.sstables[i].get(key);
      }
    }
    return null;
  }

  print() {
    console.log("MemTable:", [...this.memTable.entries()]);
    this.sstables.forEach((table, i) => {
      console.log(`SSTable ${i}:`, [...table.entries()]);
    });
  }
}

/* ============================================================
   ============================ DEMO ==========================
   ============================================================ */

console.log("---- LSM TREE ----");
const lsm = new LSMTree(3);
lsm.put(1, 100);
lsm.put(2, 200);
lsm.put(3, 300); // flush
lsm.put(4, 400);

lsm.print();
console.log("Get key 2:", lsm.get(2));

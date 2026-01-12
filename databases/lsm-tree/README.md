# LSM tree (MemTable + SSTables)

A tiny, readable example of a Log-Structured Merge Tree. It buffers writes in memory, writes an append-only WAL for durability, and flushes sorted runs to immutable SSTables.

## How the code works
- `put` appends to `wal.log` (stored next to the script), then writes to the in-memory memtable.
- When the memtable reaches the threshold (3 items in the demo), `flush` sorts entries into a new SSTable and clears the WAL.
- `recover` replays the WAL on startup so recent writes are not lost.
- `get` checks the memtable first, then walks SSTables from newest to oldest.

## Run it
From the repository root:
`node databases/lsm-tree/MemTable-SSTables-Nosql-Internal-Structure.js`

The script prints the memtable/SSTables layout and a sample lookup. Delete `databases/lsm-tree/wal.log` if you want to reset persisted state between runs.

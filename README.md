# Internal Architecture Examples

Simple Node.js demos that show core storage and caching data structures. Each folder has a short README with a plain-language explanation and how to run the sample.

## Structure
- databases/b-trees/BTrees.js - B-tree insertion and traversal example
- databases/lsm-tree/MemTable-SSTables-Nosql-Internal-Structure.js - lightweight LSM tree with a WAL, memtable, and SSTable flushes
- caching/redis/Redis.js - tiny Redis-like in-memory store with TTL and list support
- rate-limiting-algorithms/ - token bucket, leaky bucket, and sliding window limiters with plain-language READMEs

## Run the demos
Use Node.js directly from the project root:
- `node databases/b-trees/BTrees.js`
- `node databases/lsm-tree/MemTable-SSTables-Nosql-Internal-Structure.js`
- `node caching/redis/Redis.js`

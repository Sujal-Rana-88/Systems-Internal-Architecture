# Mini Redis

A small, readable Redis-like key-value store implemented in plain JavaScript.

## How the code works
- Data lives in `store` (a `Map`) and optional expirations live in `ttl`.
- `SET` writes a key with an optional TTL in seconds; `GET` checks expiration before returning a value.
- `DEL` removes keys; `EXISTS` reports whether a key is present.
- `LPUSH` and `LRANGE` implement a simple list type to match common Redis list commands.

## Run it
From the repository root:
`node caching/redis/Redis.js`

The demo sets a string, shows a key expiring after 2 seconds, pushes a few list entries, and prints the internal state.

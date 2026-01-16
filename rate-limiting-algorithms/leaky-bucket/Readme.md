Leaky Bucket Rate Limiter
=========================

Idea in plain words
- Picture a bucket with a tiny hole that drips at a fixed pace. Requests are drops. If the bucket has room, a drop goes in and the request is allowed. If the bucket is already full, new drops spill out and the request is denied.

How it works
- `allowRequest()` first drains the bucket based on how much time has passed (`leakRatePerSecond` drops per second).
- If, after leaking, the bucket is below `capacity`, it adds one drop for the new request and returns `true`.
- If the bucket would overflow, it returns `false`.

When to use
- Great for smoothing bursts into a steady flow (e.g., APIs that cannot handle spikes).
- Less ideal when you need strict "X in the last Y seconds" enforcement—use a sliding window instead.

Quick usage
```js
const { LeakyBucket } = require('./leakyBucket');
const limiter = new LeakyBucket(10, 2); // holds 10 requests, leaks 2 per second

if (limiter.allowRequest()) {
  // process request
} else {
  // tell caller to retry later
}
```

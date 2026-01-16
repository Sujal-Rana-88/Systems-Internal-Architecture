Token Bucket Rate Limiter
=========================

Idea in plain words
- Think of a jar that refills with tokens at a steady pace. Every request must hand over one token. If a token is available, the request is allowed. If the jar is empty, the request is denied until new tokens drip in.

How it works
- `allowRequest()` refills tokens based on elapsed time (`refillRatePerSecond`), without ever exceeding `capacity`.
- If at least one token is present, it spends one and returns `true`.
- If there are zero tokens, it returns `false`.

When to use
- Good for allowing short bursts (until the jar empties) while enforcing an average rate over time.
- Use when you want to favor occasional spikes but still prevent sustained overload.

Quick usage
```js
const { TokenBucket } = require('./tokenBucket');
const limiter = new TokenBucket(5, 2); // up to 5 tokens, refills 2 tokens/sec

if (limiter.allowRequest()) {
  // serve request
} else {
  // back off or queue
}
```

Sliding Window Rate Limiter
===========================

Idea in plain words
- Imagine a clipboard that only keeps timestamps from the last `windowSizeMs` milliseconds. If the clipboard has space for fewer than `limit` timestamps, a request is allowed and its time is added. If the clipboard is already full, the request is denied.

How it works
- Every call to `allowRequest()` removes timestamps older than the window.
- After cleanup, if the list is still shorter than `limit`, it records the current time and returns `true`.
- If the list is already at `limit`, it returns `false` so you can block or delay the request.

When to use
- Good for steady, even traffic limits like "no more than 100 requests in the last 60 seconds."
- Avoid when you need to smooth bursts more gently; use token or leaky buckets for that.

Quick usage
```js
const { SlidingWindow } = require('./slidingWindow');
const limiter = new SlidingWindow(5, 1000); // 5 requests per 1s window

if (limiter.allowRequest()) {
  // handle request
} else {
  // reject or slow down
}
```

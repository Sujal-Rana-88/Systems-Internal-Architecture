class SlidingWindow {
  constructor(limit, windowSizeMs) {
    this.limit = limit;
    this.windowSize = windowSizeMs;
    this.timestamps = [];
  }

  allowRequest() {
    const now = Date.now();

    // Remove old requests
    this.timestamps = this.timestamps.filter(
      ts => ts > now - this.windowSize
    );

    if (this.timestamps.length < this.limit) {
      this.timestamps.push(now);
      return true;
    }
    return false;
  }
}

module.exports = {
  SlidingWindow
};

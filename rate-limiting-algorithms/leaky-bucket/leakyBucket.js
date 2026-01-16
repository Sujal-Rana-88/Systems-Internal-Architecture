class LeakyBucket {
  constructor(capacity, leakRatePerSecond) {
    this.capacity = capacity;
    this.queue = 0;
    this.leakRate = leakRatePerSecond;
    this.lastLeak = Date.now();
  }

  allowRequest() {
    const now = Date.now();
    const elapsed = (now - this.lastLeak) / 1000;

    const leaked = elapsed * this.leakRate;
    this.queue = Math.max(0, this.queue - leaked);
    this.lastLeak = now;

    if (this.queue < this.capacity) {
      this.queue += 1;
      return true;
    }
    return false;
  }
}

module.exports = {
  LeakyBucket
};

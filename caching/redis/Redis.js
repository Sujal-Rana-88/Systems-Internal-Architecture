class MiniRedis {
  constructor() {
    // Redis main data structure
    this.store = new Map();

    // Optional TTL support
    this.ttl = new Map();
  }

  /* ---------------- CORE COMMANDS ---------------- */

  SET(key, value, expireSeconds = null) {
    this.store.set(key, value);

    if (expireSeconds !== null) {
      const expireAt = Date.now() + expireSeconds * 1000;
      this.ttl.set(key, expireAt);
    }

    return "OK";
  }

  GET(key) {
    if (!this.store.has(key)) return null;

    // Check expiration
    if (this.ttl.has(key)) {
      if (Date.now() > this.ttl.get(key)) {
        this.store.delete(key);
        this.ttl.delete(key);
        return null;
      }
    }

    return this.store.get(key);
  }

  DEL(key) {
    this.ttl.delete(key);
    return this.store.delete(key) ? 1 : 0;
  }

  EXISTS(key) {
    return this.store.has(key) ? 1 : 0;
  }

  /* ---------------- DATA TYPES ---------------- */

  LPUSH(key, value) {
    if (!this.store.has(key)) {
      this.store.set(key, []);
    }

    const list = this.store.get(key);
    list.unshift(value);
    return list.length;
  }

  LRANGE(key, start, end) {
    const list = this.store.get(key) || [];
    return list.slice(start, end + 1);
  }

  /* ---------------- DEBUG ---------------- */

  PRINT() {
    console.log("STORE:", this.store);
    console.log("TTL:", this.ttl);
  }
}

/* ---------------- TEST ---------------- */

const redis = new MiniRedis();

console.log(redis.SET("name", "Phaedrus"));
console.log(redis.GET("name"));

redis.SET("count", 10, 2); // expire in 2 seconds
setTimeout(() => {
  console.log("count after expire:", redis.GET("count"));
}, 3000);

redis.LPUSH("numbers", 1);
redis.LPUSH("numbers", 2);
redis.LPUSH("numbers", 3);

console.log(redis.LRANGE("numbers", 0, 2));
redis.PRINT();

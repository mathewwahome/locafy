// middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');
const Redis = require('redis');

const redisClient = Redis.createClient({
  url: process.env.REDIS_URL
});

// Different limits for different endpoints
const createRateLimiter = (windowMs, max, message) => {
  return rateLimit({
    store: new RedisStore({
      client: redisClient,
      prefix: 'rl:'
    }),
    windowMs,
    max,
    message: { error: message },
    standardHeaders: true,
    legacyHeaders: false
  });
};

// Export different limiters
module.exports = {
  authLimiter: createRateLimiter(15 * 60 * 1000, 5, 'Too many auth attempts'),
  apiLimiter: createRateLimiter(15 * 60 * 1000, 100, 'Too many requests'),
  orderLimiter: createRateLimiter(60 * 60 * 1000, 10, 'Too many orders per hour')
};
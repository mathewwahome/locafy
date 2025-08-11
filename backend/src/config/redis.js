const redis = require('redis');

const client = redis.createClient({
    url: process.env.REDIS_URL,
    retry_strategy: (options) => {
        if (options.error && options.error.code === 'ECONNREFUSED') {
            return new Error('The Redis server is not available');
        }
        if (options.total_retry_time > 1000 * 60 * 60) {
            return new Error('Retry time exhausted');
        }
        if (options.attempt > 10) {
            return undefined;
        }
        return Math.min(options.attempt * 100, 3000);
    },
});

client.on('connect', () => {
    console.log('✅ Connected to Redis server');
});

client.on('error', (err) => {
    console.error('❌ Redis connection error:', err);
});

client.connect();

module.exports = client;
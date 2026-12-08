const NodeCache = require('node-cache');

// 60-second TTL for cached responses
module.exports = new NodeCache({ stdTTL: 60 });

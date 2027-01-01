const requests = new Map();

module.exports = function rateLimiter(req, res, next) {
  const ip = req.ip;
  const count = (requests.get(ip) || 0) + 1;
  requests.set(ip, count);
  if (count > 100) return res.status(429).send('Too many requests');
  next();
};

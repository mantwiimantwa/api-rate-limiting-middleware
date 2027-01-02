const store = new Map();

module.exports = (limit = 60) => (req, res, next) => {
  const key = req.ip;
  const count = (store.get(key) || 0) + 1;
  store.set(key, count);
  if (count > limit) return res.status(429).send('Too many requests');
  next();
};

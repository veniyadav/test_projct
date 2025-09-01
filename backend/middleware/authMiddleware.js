exports.ensureAuth = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.status(401).json({ message: 'Not authenticated' });
};

exports.ensureRole = (role) => (req, res, next) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) return res.status(401).json({ message: 'Not authenticated' });
  if (req.user.role === role || req.user.role === 'admin') return next(); // admin bypass
  return res.status(403).json({ message: 'Forbidden' });
};
const passport = require('passport');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;
//     if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

//     const exists = await User.findOne({ email: email.toLowerCase() });
//     if (exists) return res.status(400).json({ message: 'User already exists' });

//     const hash = await bcrypt.hash(password, 10);
//     const newUser = new User({ name, email: email.toLowerCase(), password: hash, role: role || 'user' });
//     await newUser.save();
//     res.json({ message: 'User created', user: { id: newUser._id, email: newUser.email, role: newUser.role } });
//   } catch (err) { res.status(500).json({ message: err.message }); }
// };

exports.login = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ message: info?.message || 'Authentication failed' });
    req.logIn(user, (err) => {
      if (err) return next(err);
      // On success return user info (omit password)
      const { _id, name, email, role } = user;
      return res.json({ user: { _id, name, email, role } });
    });
  })(req, res, next);
};

exports.logout = (req, res) => {
  req.logout(() => {
    res.json({ message: 'Logged out' });
  });
};

exports.current = (req, res) => {
  if (!req.user) return res.status(401).json({ user: null });
  res.json({ user: req.user });
};
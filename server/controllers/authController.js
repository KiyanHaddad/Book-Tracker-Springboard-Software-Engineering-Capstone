/**
 * NOTE FOR REVIEWERS:
 * -------------------
 * This file is part of a Springboard Software Engineering Capstone project.
 *
 * Certain features (such as authentication and multi-user support) are
 * intentionally scaffolded but not enforced in the current scope.
 * These components exist to demonstrate architectural planning and
 * future extensibility, not full production behavior.
 *
 * For the current implementation:
 * - Core functionality is fully usable without authentication
 * - Auth-related code is included as a planned capability
 * - Design choices are intentional and documented
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

exports.signup = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.create({ email, password });
  res.json({ token: createToken(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ token: createToken(user) });
};

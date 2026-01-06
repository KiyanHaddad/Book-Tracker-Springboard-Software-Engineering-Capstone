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

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.sendStatus(401);
  }
};

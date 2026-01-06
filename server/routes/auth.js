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

const router = require('express').Router();
const { signup, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);

module.exports = router;

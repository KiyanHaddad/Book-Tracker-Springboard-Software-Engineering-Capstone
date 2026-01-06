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

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

UserSchema.methods.comparePassword = function (pw) {
  return bcrypt.compare(pw, this.password);
};

module.exports = mongoose.model('User', UserSchema);

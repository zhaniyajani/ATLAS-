const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Enter your name'],
    trim: true,
    minlength: [2, 'Name must have at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Enter your email'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Enter a correct email']
  },
  passwordHash: { type: String, required: true }, // never the password itself
  role: { type: String, enum: ['member', 'admin'], default: 'member' }
});

module.exports = mongoose.model('User', userSchema);

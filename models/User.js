// Модель пользователя: имя, почта, хеш пароля и роль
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
    // Это индекс в MongoDB, дубликат отклоняет сама база
    unique: true,
    trim: true,
    // lowercase: переводит в маленькие буквы перед сохранением.
    // Aliya@Mail.com и aliya@mail.com станут одной и той же почтой
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Enter a correct email']
  },
  // Хеш пароля, а не сам пароль. Его создаёт bcrypt в authController.js
  // Из хеша нельзя напрямую получить пароль обратно
  passwordHash: { type: String, required: true }, // never the password itself
  role: { type: String, enum: ['member', 'admin'], default: 'member' }
});

module.exports = mongoose.model('User', userSchema);

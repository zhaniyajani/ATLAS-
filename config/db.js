// config/db.js : connection to MongoDB (uses app.js and seed.js)
// Mongoose: библиотека для работы с MongoDB из Node.js
const mongoose = require('mongoose');

async function connectDB() {
  // if the database does not answer in 5 seconds, we get an error from connect
  // process.env.MONGODB_URI: адрес базы из файла .env.
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  // Эта строка выполнится, только если подключение прошло успешно
  console.log('MongoDB connected');
}

module.exports = connectDB;

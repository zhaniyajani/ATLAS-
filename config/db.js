// config/db.js : connection to MongoDB
const mongoose = require('mongoose');

async function connectDB() {
  // if the database does not answer in 5 seconds, we get an error
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log('MongoDB connected');
}

module.exports = connectDB;

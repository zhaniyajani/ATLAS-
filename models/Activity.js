const mongoose = require('mongoose');

// one line of the plan: what we do, when and where
const activitySchema = new mongoose.Schema({
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
  city: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'City',
    required: [true, 'Choose a city']
  },
  date: { type: Date, required: [true, 'Choose the day'] },
  time: {
    type: String,
    required: [true, 'Choose the time'],
    match: [/^\d\d:\d\d$/, 'Enter the time like 09:30']
  },
  title: {
    type: String,
    required: [true, 'Enter what you are going to do'],
    trim: true,
    maxlength: [80, 'This text must have 80 characters or fewer']
  }
});

module.exports = mongoose.model('Activity', activitySchema);

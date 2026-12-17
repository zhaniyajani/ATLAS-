// Модель одного пункта плана поездки: что делаем, когда и где
// Модель описывает, какие поля есть у документа и какие у них правила
const mongoose = require('mongoose');

// one line of the plan: what we do, when and where
// MongoDB - любые данные, правила проверяет Mongoose
const activitySchema = new mongoose.Schema({

  // К какой поездке относится пункт
  // ObjectId: тип для id документов MongoDB. Храним не всю поездку, а её id
  // required: true: без поездки пункт сохранить нельзя
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
  city: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'City',
    required: [true, 'Choose a city']
  },

  // Что день внутри поездки, проверяет activityController.js:
  // модель знает только id поездки, а не её даты
  date: { type: Date, required: [true, 'Choose the day'] },
  time: {
    type: String,
    required: [true, 'Choose the time'],
    // match: текст должен подходить под шаблон (ХХ:ХХ).
    // ^   начало текста, \d  одна цифра от 0 до 9, $   конец текста
    match: [/^\d\d:\d\d$/, 'Enter the time like 09:30']
  },
  title: {
    type: String,
    required: [true, 'Enter what you are going to do'],
    trim: true, // trim убирает пробелы в начале и в конце
    maxlength: [80, 'This text must have 80 characters or fewer']
  }
});

module.exports = mongoose.model('Activity', activitySchema);

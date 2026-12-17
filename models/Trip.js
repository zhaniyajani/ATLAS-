// Модель страны: общая информация и пять чисел Всемирного банка.
// Страны добавляет seed.js из файла data/countries.json,
// на сайте их можно только смотрет
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: {
    type: String,
    required: [true, 'Enter a title'],
    trim: true,
    minlength: [3, 'Title must have at least 3 characters'],
    maxlength: [60, 'Title must have 60 characters or fewer']
  },
  // Страна поездки: храним id, а populate('country') подставит всю страну.
  // В одной поездке одна страна
  country: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country',
    required: [true, 'Choose a country']
  },
  startDate: { type: Date, required: [true, 'Choose the first day'] },
  endDate: {
    type: Date,
    required: [true, 'Choose the last day'],
    // our own rule: "this" is the trip that is being saved
    validate: {
      validator: function (value) {
        return !this.startDate || value >= this.startDate;
      },
      message: 'The last day cannot be before the first day'
    }
  },
  status: {
    type: String,
    enum: { values: ['idea', 'planned', 'completed'], message: 'Choose a status from the list' },
    default: 'idea'
  },
  notes: { type: String, trim: true, maxlength: [500, 'Notes must have 500 characters or fewer'] }
});

module.exports = mongoose.model('Trip', tripSchema);

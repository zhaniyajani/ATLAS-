// Модель страны: общая информация и пять чисел Всемирного банка.
// Страны добавляет seed.js из файла data/countries.json,
// на сайте их можно только смотрет
const mongoose = require('mongoose');

// one number of the World Bank and its year, for example { value: 0.98, year: 2024 }
const indicator = { value: Number, year: Number };

const countrySchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // ITA, used by the World Bank
  iso2: { type: String, required: true, unique: true }, // IT, used by the holidays API
  name: { type: String, required: true },
  continent: {
    type: String,
    enum: ['Africa', 'Asia', 'Europe', 'North America', 'Oceania', 'South America']
  },
  capital: String,
  currency: String,
  languages: String,
  bestTime: String,
  description: String,

  tourism: indicator,
  homicides: indicator,
  inflation: indicator,
  exchange: indicator,
  population: indicator
});

module.exports = mongoose.model('Country', countrySchema);

// REST API: answers with JSON
const Country = require('../models/Country');

// GET /api/countries
exports.getCountries = async function (req, res) {
  try {
    const countries = await Country.find().sort({ name: 1 });
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// GET /api/countries/ITA
exports.getCountry = async function (req, res) {
  try {
    const country = await Country.findOne({ code: req.params.code.toUpperCase() });
    if (!country) {
      return res.status(404).json({ error: 'Country not found' });
    }
    res.json(country);
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
};

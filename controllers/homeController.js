// the home page
const Country = require('../models/Country');

exports.showHome = async function (req, res, next) {
  try {
    // the list is needed for the small form "compare two countries"
    const countries = await Country.find().sort({ name: 1 });
    res.render('home', { title: 'ATLAS', countries: countries });
  } catch (err) {
    next(err); // sends the error to errorHandler.js
  }
};

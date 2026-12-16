// public holidays of one country
const Country = require('../models/Country');
const { getHolidays } = require('../services/holidayService');

// GET /holidays?country=ITA&year=2027
exports.showHolidays = async function (req, res, next) {
  try {
    const countries = await Country.find().sort({ name: 1 });
    const currentYear = new Date().getFullYear();
    const year = Number(req.query.year) || currentYear;
    const code = req.query.country || 'KAZ';
    const country = countries.find(function (c) { return c.code === code; });

    let holidays = [];
    let error = null;

    if (!country) {
      error = 'Choose a country from the list';
    } else if (year < currentYear - 1 || year > currentYear + 3) {
      error = 'Choose a year from the list';
    } else {
      // the API can be unavailable, then the page still opens, but with a message
      try {
        holidays = await getHolidays(country.iso2, year);
      } catch (err) {
        console.log('Holidays API: ' + err.message);
        error = 'The holidays service does not answer now. Please try again later';
      }
    }

    res.render('holidays', {
      title: 'Holidays',
      countries: countries,
      country: country,
      year: year,
      currentYear: currentYear,
      holidays: holidays,
      error: error
    });
  } catch (err) {
    next(err);
  }
};

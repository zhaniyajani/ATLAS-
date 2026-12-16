// countries: the list, one country, the comparison
const Country = require('../models/Country');
const City = require('../models/City');
const INDICATORS = require('../config/indicators');
const formatNumber = require('../utils/formatNumber');

const PER_PAGE = 8;

// GET /countries?q=rome&continent=Europe&sort=population&page=2
exports.list = async function (req, res, next) {
  try {
    const q = String(req.query.q || '').trim();
    const continent = String(req.query.continent || '');
    const sort = String(req.query.sort || 'name');

    // 1. search: what we are looking for
    const filter = {};
    if (q) {
      // signs like ( or * have a special meaning in a search pattern, so we remove them
      const text = q.replace(/[.*+?^${}()|[\]\\]/g, '');
      // $regex finds a part of the word, 'i' means capital letters do not matter
      filter.$or = [
        { name: { $regex: text, $options: 'i' } },
        { capital: { $regex: text, $options: 'i' } }
      ];
    }
    if (continent) {
      filter.continent = continent;
    }

    // 2. sort: 1 is from small to big, -1 is from big to small
    let order = { name: 1 };
    if (sort === 'population') {
      order = { 'population.value': -1 };
    }
    if (sort === 'inflation') {
      order = { 'inflation.value': 1 };
    }

    // 3. pages: for page 3 we skip 16 countries and take the next 8
    const total = await Country.countDocuments(filter);
    const pages = Math.ceil(total / PER_PAGE);
    let page = parseInt(req.query.page) || 1;
    if (page < 1 || page > pages) {
      page = 1;
    }

    const countries = await Country.find(filter)
      .sort(order)
      .skip((page - 1) * PER_PAGE)
      .limit(PER_PAGE);

    res.render('countries/list', {
      title: 'Countries',
      countries: countries,
      total: total,
      page: page,
      pages: pages,
      q: q,
      continent: continent,
      sort: sort,
      format: formatNumber
    });
  } catch (err) {
    next(err);
  }
};

// GET /countries/ITA
exports.show = async function (req, res, next) {
  try {
    const country = await Country.findOne({ code: req.params.code.toUpperCase() });
    if (!country) {
      const error = new Error('This country is not in ATLAS');
      error.status = 404;
      throw error; // jump to catch
    }
    const cities = await City.find({ country: country._id }).sort({ name: 1 });

    res.render('countries/show', {
      title: country.name,
      country: country,
      cities: cities,
      indicators: INDICATORS,
      format: formatNumber
    });
  } catch (err) {
    next(err);
  }
};

// GET /compare?country1=ITA&country2=JPN
exports.compare = async function (req, res, next) {
  try {
    const countries = await Country.find().sort({ name: 1 });
    const code1 = req.query.country1;
    const code2 = req.query.country2;

    // find() gives undefined when there is no such country
    const country1 = countries.find(function (c) { return c.code === code1; });
    const country2 = countries.find(function (c) { return c.code === code2; });

    // the message is shown only after the form was sent
    let error = null;
    if (code1 !== undefined || code2 !== undefined) {
      if (!country1 || !country2) {
        error = 'Choose two countries';
      } else if (country1 === country2) {
        error = 'Choose two different countries';
      }
    }

    res.render('countries/compare', {
      title: 'Compare',
      countries: countries,
      country1: country1,
      country2: country2,
      error: error,
      indicators: INDICATORS,
      format: formatNumber
    });
  } catch (err) {
    next(err);
  }
};

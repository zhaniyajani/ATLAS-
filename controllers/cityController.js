// cities: full CRUD (create, read, update, delete)
const City = require('../models/City');
const Country = require('../models/Country');
const Activity = require('../models/Activity');
const getErrors = require('../utils/getErrors');

// finds the city or throws a 404 error
async function findCity(id) {
  // populate() puts the whole country in place of its id
  const city = await City.findById(id).populate('country');
  if (!city) {
    const error = new Error('City not found');
    error.status = 404;
    throw error;
  }
  return city;
}

// the same page is used for a new city and for editing
async function renderForm(res, data) {
  const countries = await Country.find().sort({ name: 1 });
  res.render('cities/form', {
    title: data.id ? 'Edit city' : 'New city',
    id: data.id,         // empty for a new city
    form: data.form,     // what is written in the fields
    errors: data.errors, // messages under the fields
    countries: countries
  });
}

// READ: all cities
exports.list = async function (req, res, next) {
  try {
    const cities = await City.find().sort({ name: 1 }).populate('country');
    res.render('cities/list', { title: 'Cities', cities: cities });
  } catch (err) {
    next(err);
  }
};

// READ: one city
exports.show = async function (req, res, next) {
  try {
    const city = await findCity(req.params.id);
    res.render('cities/show', { title: city.name, city: city });
  } catch (err) {
    next(err);
  }
};

// CREATE: the empty form
exports.showNew = async function (req, res, next) {
  try {
    await renderForm(res, { form: {}, errors: {} });
  } catch (err) {
    next(err);
  }
};

// CREATE: save the new city
exports.create = async function (req, res, next) {
  try {
    const city = new City();
    const errors = await saveCity(req, city);
    if (errors) {
      res.status(400);
      return await renderForm(res, { form: req.body, errors: errors });
    }
    res.redirect('/cities/' + city._id);
  } catch (err) {
    next(err);
  }
};

// UPDATE: the form with the current values
exports.showEdit = async function (req, res, next) {
  try {
    const city = await findCity(req.params.id);
    const form = {
      name: city.name,
      country: city.country._id,
      description: city.description,
      sights: city.sights
    };
    await renderForm(res, { id: city._id, form: form, errors: {} });
  } catch (err) {
    next(err);
  }
};

// UPDATE: save the changes
exports.update = async function (req, res, next) {
  try {
    const city = await findCity(req.params.id);
    const errors = await saveCity(req, city);
    if (errors) {
      res.status(400);
      return await renderForm(res, { id: city._id, form: req.body, errors: errors });
    }
    res.redirect('/cities/' + city._id);
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.remove = async function (req, res, next) {
  try {
    const city = await findCity(req.params.id);

    // activities of trips keep the id of the city; if we delete the city,
    // these activities lose their place, so such a city cannot be deleted
    const used = await Activity.countDocuments({ city: city._id });
    if (used > 0) {
      res.status(400);
      return res.render('cities/show', {
        title: city.name,
        city: city,
        error: 'This city is used in ' + used + ' activities of trips, so it cannot be deleted'
      });
    }

    await city.deleteOne();
    res.redirect('/cities');
  } catch (err) {
    next(err);
  }
};

// Puts the form values into the city and saves it.
// Returns null if everything is fine, or the messages for the form
async function saveCity(req, city) {
  city.name = req.body.name;
  city.country = req.body.country || null;
  city.description = req.body.description;
  city.sights = req.body.sights;

  if (req.fileError) {
    return { image: req.fileError };
  }
  if (req.file) { // a new photo was chosen
    city.image = req.file.filename;
  }

  try {
    await city.save(); // save() checks all the rules from the model
    return null;
  } catch (err) {
    if (err.name === 'ValidationError') {
      return getErrors(err);
    }
    throw err;
  }
}

// trips: full CRUD (create, read, update, delete)
const Trip = require('../models/Trip');
const Activity = require('../models/Activity');
const Country = require('../models/Country');
const getErrors = require('../utils/getErrors');
const { getHolidays } = require('../services/holidayService');

// Finds a trip of the logged-in user or throws a 404 error.
// We search by the id AND by the user, so nobody can open a trip of another person
async function findTrip(req) {
  const trip = await Trip.findOne({ _id: req.params.id, user: req.session.user.id }).populate('country');
  if (!trip) {
    const error = new Error('Trip not found');
    error.status = 404;
    throw error;
  }
  return trip;
}

// the same page is used for a new trip and for editing
async function renderForm(res, data) {
  const countries = await Country.find().sort({ name: 1 });
  res.render('trips/form', {
    title: data.id ? 'Edit trip' : 'New trip',
    id: data.id,         // empty for a new trip
    form: data.form,     // what is written in the fields
    errors: data.errors, // messages under the fields
    countries: countries
  });
}

// Holidays of the country that fall on the days of the trip
async function getTripHolidays(trip) {
  // '2027-04-23': texts in this form can be compared with < and >
  const firstDay = trip.startDate.toISOString().slice(0, 10);
  const lastDay = trip.endDate.toISOString().slice(0, 10);
  try {
    // a trip can go over New Year (for example 28.12.2026 - 05.01.2027),
    // so we ask the API for every year of the trip, not only for the first one
    const years = [];
    for (let year = trip.startDate.getUTCFullYear(); year <= trip.endDate.getUTCFullYear(); year++) {
      years.push(year);
    }
    // Promise.all sends the requests at the same time and waits for all answers
    const lists = await Promise.all(years.map(function (year) {
      return getHolidays(trip.country.iso2, year);
    }));
    const holidays = lists.flat(); // [[...2026], [...2027]] becomes one list

    return holidays.filter(function (holiday) {
      return holiday.date >= firstDay && holiday.date <= lastDay;
    });
  } catch (err) {
    // without the API the trip still opens, only without the holidays
    console.log('Holidays API: ' + err.message);
    return [];
  }
}

// READ: all trips of the user
exports.list = async function (req, res, next) {
  try {
    const trips = await Trip.find({ user: req.session.user.id }).sort({ startDate: 1 }).populate('country');
    res.render('trips/list', { title: 'My trips', trips: trips });
  } catch (err) {
    next(err);
  }
};

// READ: one trip with its plan
exports.show = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const activities = await Activity.find({ trip: trip._id }).sort({ date: 1, time: 1 }).populate('city');
    const holidays = await getTripHolidays(trip);

    res.render('trips/show', {
      title: trip.title,
      trip: trip,
      activities: activities,
      holidays: holidays
    });
  } catch (err) {
    next(err);
  }
};

// CREATE: the empty form. ?country=... comes from the button "Plan a trip here"
exports.showNew = async function (req, res, next) {
  try {
    await renderForm(res, { form: { country: req.query.country, status: 'idea' }, errors: {} });
  } catch (err) {
    next(err);
  }
};

// CREATE: save the new trip
exports.create = async function (req, res, next) {
  try {
    const trip = new Trip({ user: req.session.user.id });
    const errors = await saveTrip(req, trip);
    if (errors) {
      res.status(400);
      return await renderForm(res, { form: req.body, errors: errors });
    }
    res.redirect('/trips/' + trip._id);
  } catch (err) {
    next(err);
  }
};

// UPDATE: the form with the current values
exports.showEdit = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const form = {
      title: trip.title,
      country: trip.country._id,
      startDate: trip.startDate.toISOString().slice(0, 10), // the form needs 2027-04-23
      endDate: trip.endDate.toISOString().slice(0, 10),
      status: trip.status,
      notes: trip.notes
    };
    await renderForm(res, { id: trip._id, form: form, errors: {} });
  } catch (err) {
    next(err);
  }
};

// UPDATE: save the changes
exports.update = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const errors = await saveTrip(req, trip);
    if (errors) {
      res.status(400);
      return await renderForm(res, { id: trip._id, form: req.body, errors: errors });
    }
    res.redirect('/trips/' + trip._id);
  } catch (err) {
    next(err);
  }
};

// DELETE: the trip and all its activities
exports.remove = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    await Activity.deleteMany({ trip: trip._id });
    await trip.deleteOne();
    res.redirect('/trips');
  } catch (err) {
    next(err);
  }
};

// Puts the form values into the trip and saves it.
// Returns null if everything is fine, or the messages for the form
async function saveTrip(req, trip) {
  trip.title = req.body.title;
  trip.country = req.body.country || null;
  trip.startDate = req.body.startDate;
  trip.endDate = req.body.endDate;
  trip.status = req.body.status;
  trip.notes = req.body.notes;

  try {
    await trip.save(); // save() checks all the rules from the model
    return null;
  } catch (err) {
    if (err.name === 'ValidationError') {
      return getErrors(err);
    }
    throw err;
  }
}

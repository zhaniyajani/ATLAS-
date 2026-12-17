// Контроллер пунктов плана внутри поездки (например «09:00, Colosseum, Rome»).
// Здесь создание, изменение и удаление. Список пунктов показывает
const Activity = require('../models/Activity');
const City = require('../models/City');
const Trip = require('../models/Trip');
// Ошибка Mongoose ----> простой объект { title: 'сообщение' }
const getErrors = require('../utils/getErrors');

// the trip must belong to the logged-in user
async function findTrip(req) {
  // id поездки из адреса, id of the user
  const trip = await Trip.findOne({ _id: req.params.id, user: req.session.user.id });
  // findOne() возвращает null, если ничего не найдено
  if (!trip) {
    const error = new Error('Trip not found');
    error.status = 404;
    throw error;
  }
  return trip;
}

// the activity must belong to this trip
async function findActivity(req, trip) {
  const activity = await Activity.findOne({ _id: req.params.activityId, trip: trip._id });
  if (!activity) {
    const error = new Error('Activity not found');
    error.status = 404;
    throw error;
  }
  return activity;
}

async function renderForm(res, data) {
  // Для списка берём только города страны этой поездки.
  // sort({ name: 1 }): по алфавиту от A до Z
  const cities = await City.find({ country: data.trip.country }).sort({ name: 1 });
  //передача данных в views/trips/activity.ejs
  res.render('trips/activity', {
    title: data.id ? 'Edit activity' : 'New activity',
    trip: data.trip,
    id: data.id,
    form: data.form,
    errors: data.errors,
    cities: cities
  });
}

// CREATE: the empty form
// GET /trips/:id/activities/new : пустая форма
exports.showNew = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    // slice(0, 10) оставляет первые 10 символов "2023-05-04"
    const firstDay = trip.startDate.toISOString().slice(0, 10);
    await renderForm(res, { trip: trip, form: { date: firstDay }, errors: {} });
  } catch (err) {
    next(err);
  }
};

// CREATE: save the new activity
// POST /trips/:id/activities : сохранение нового пункта
exports.create = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const activity = new Activity({ trip: trip._id });
    const errors = await saveActivity(req, activity, trip);
    if (errors) {
      res.status(400);
      return await renderForm(res, { trip: trip, form: req.body, errors: errors });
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
    const activity = await findActivity(req, trip);
    const form = {
      title: activity.title,
      city: activity.city,
      date: activity.date.toISOString().slice(0, 10),
      time: activity.time
    };
    await renderForm(res, { trip: trip, id: activity._id, form: form, errors: {} });
  } catch (err) {
    next(err);
  }
};

// UPDATE: save the changes
exports.update = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const activity = await findActivity(req, trip);
    const errors = await saveActivity(req, activity, trip);
    if (errors) {
      res.status(400);
      return await renderForm(res, { trip: trip, id: activity._id, form: req.body, errors: errors });
    }
    res.redirect('/trips/' + trip._id);
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.remove = async function (req, res, next) {
  try {
    const trip = await findTrip(req);
    const activity = await findActivity(req, trip);
    await activity.deleteOne();
    res.redirect('/trips/' + trip._id);
  } catch (err) {
    next(err);
  }
};

// Returns null if everything is fine, or the messages for the form
async function saveActivity(req, activity, trip) {
  activity.title = req.body.title;
  activity.city = req.body.city || null;
  activity.date = req.body.date;
  activity.time = req.body.time;

  // first we check the rules of the model, so the user sees all the messages at once
  let errors = {};
  try {
    await activity.validate(); // the same rules as save(), but nothing is written to the database
  } catch (err) {
    if (err.name !== 'ValidationError') {
      throw err;
    }
    errors = getErrors(err);
  }

  // the model does not know the dates of the trip, so this rule is here
  // (only if the date itself is correct, otherwise there is already a message)
  if (!errors.date && (activity.date < trip.startDate || activity.date > trip.endDate)) {
    errors.date = 'Choose a day of this trip';
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  try {
    await activity.save();
    return null;
  } catch (err) {
    if (err.name === 'ValidationError') {
      return getErrors(err);
    }
    throw err;
  }
}

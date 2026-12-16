// seed.js : fills the database with sample data (run: node seed.js)
// Careful: it deletes the old data first
require('dotenv').config({ quiet: true });

const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const INDICATORS = require('./config/indicators');
const { getLatestValues } = require('./services/worldBankService');

const User = require('./models/User');
const Country = require('./models/Country');
const City = require('./models/City');
const Trip = require('./models/Trip');
const Activity = require('./models/Activity');

const countriesData = require('./data/countries.json');
const citiesData = require('./data/cities.json');

async function seed() {
  await connectDB();

  await User.deleteMany();
  await Country.deleteMany();
  await City.deleteMany();
  await Trip.deleteMany();
  await Activity.deleteMany();

  // countries
  await Country.create(countriesData);

  // cities: in the file there is a code (ITA), but the model needs the id of the country
  for (const data of citiesData) {
    const country = await Country.findOne({ code: data.country });
    await City.create({
      name: data.name,
      country: country._id,
      description: data.description,
      sights: data.attractions.join(', ')
    });
  }

  // users, the password is the same for both
  const passwordHash = await bcrypt.hash('Password123', 10);
  const aliya = await User.create({ name: 'Aliya', email: 'aliya@atlas.test', passwordHash: passwordHash });
  await User.create({ name: 'Admin', email: 'admin@atlas.test', passwordHash: passwordHash, role: 'admin' });

  // trips
  const italy = await Country.findOne({ code: 'ITA' });
  const japan = await Country.findOne({ code: 'JPN' });
  const georgia = await Country.findOne({ code: 'GEO' });

  const trip = await Trip.create({
    user: aliya._id, title: 'Italy by train', country: italy._id,
    startDate: '2027-04-23', endDate: '2027-04-29', status: 'planned', notes: 'One backpack each.'
  });
  await Trip.create({
    user: aliya._id, title: 'Cherry blossom, if we are lucky', country: japan._id,
    startDate: '2027-03-29', endDate: '2027-04-05', status: 'idea'
  });
  await Trip.create({
    user: aliya._id, title: 'Georgia by minibus', country: georgia._id,
    startDate: '2026-08-10', endDate: '2026-08-16', status: 'completed'
  });

  // the plan of the trip to Italy
  const rome = await City.findOne({ name: 'Rome' });
  const florence = await City.findOne({ name: 'Florence' });
  const venice = await City.findOne({ name: 'Venice' });
  await Activity.create([
    { trip: trip._id, city: rome._id, date: '2027-04-23', time: '14:30', title: 'Check in near the station' },
    { trip: trip._id, city: rome._id, date: '2027-04-23', time: '19:00', title: 'Dinner in Trastevere' },
    { trip: trip._id, city: rome._id, date: '2027-04-24', time: '09:00', title: 'Colosseum' },
    { trip: trip._id, city: rome._id, date: '2027-04-25', time: '10:00', title: 'Liberation Day in the city centre' },
    { trip: trip._id, city: florence._id, date: '2027-04-26', time: '08:35', title: 'Train to Florence' },
    { trip: trip._id, city: florence._id, date: '2027-04-26', time: '15:00', title: 'Uffizi Gallery' },
    { trip: trip._id, city: venice._id, date: '2027-04-28', time: '10:20', title: 'Train to Venice' }
  ]);

  console.log('Sample data is saved');
  await updateFromWorldBank();
}

// The file countries.json already has real numbers of the World Bank.
// Here we ask the API for newer ones. If it does not answer, the old numbers stay
async function updateFromWorldBank() {
  const codes = countriesData.map(function (c) { return c.code; });

  for (const indicator of INDICATORS) {
    try {
      const rows = await getLatestValues(codes, indicator.code);
      for (const row of rows) {
        // [indicator.field] means: the name of the field is inside the variable
        await Country.updateOne(
          { code: row.code },
          { [indicator.field]: { value: row.value, year: row.year } }
        );
      }
      console.log('World Bank: ' + indicator.name + ' is updated');
    } catch (err) {
      console.log('World Bank: ' + indicator.name + ' is not updated (' + err.message + ')');
    }
  }
}

seed()
  .then(function () {
    console.log('Done. Log in: aliya@atlas.test or admin@atlas.test, password: Password123');
  })
  .catch(function (err) {
    console.log('Error: ' + err.message);
  })
  .finally(function () {
    mongoose.disconnect();
  });

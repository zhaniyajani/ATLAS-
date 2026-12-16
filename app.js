// app.js : the starting point of the application (npm start runs this file)

// reads the file .env and puts its lines into process.env
require('dotenv').config({ quiet: true });

const express = require('express');
const path = require('path');
const session = require('express-session');

const connectDB = require('./config/db');
const formatDate = require('./utils/formatDate');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// without these two lines in .env the server cannot work, so we stop at once
// with a clear message instead of a strange error on the first request
if (!process.env.MONGODB_URI || !process.env.SESSION_SECRET) {
  console.log('Fill in MONGODB_URI and SESSION_SECRET in the file .env (see .env.example)');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// EJS turns .ejs files into HTML pages
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// app.locals: values that every page can use
app.locals.formatDate = formatDate;
app.locals.countryCompareUrl = process.env.COUNTRY_COMPARE_URL;
app.locals.holidayPlannerUrl = process.env.HOLIDAY_PLANNER_URL;

// middleware: every request goes through these lines from top to bottom
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // form data goes to req.body
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// the logged-in user is kept in the session, here we give it to all pages
app.use(function (req, res, next) {
  res.locals.user = req.session.user;
  next();
});

// routes
app.use('/', require('./routes/index'));
app.use('/', require('./routes/auth'));
app.use('/countries', require('./routes/countries'));
app.use('/cities', require('./routes/cities'));
app.use('/trips', require('./routes/trips'));
app.use('/api', require('./routes/api'));

// no route answered: 404 page. Someone called next(err): error page
app.use(notFound);
app.use(errorHandler);

// first connect to the database, then start the server
connectDB()
  .then(function () {
    app.listen(PORT, function (err) {
      if (err) {
        console.log('Could not start the server: ' + err.message);
        process.exit(1);
      }
      console.log('Server running at http://localhost:' + PORT);
    });
  })
  .catch(function (err) {
    console.log('Could not connect to MongoDB: ' + err.message);
    process.exit(1);
  });

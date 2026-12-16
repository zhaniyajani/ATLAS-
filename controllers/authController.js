// registration, login, logout
const bcrypt = require('bcrypt');
const User = require('../models/User');
const getErrors = require('../utils/getErrors');

exports.showRegister = function (req, res) {
  res.render('auth/register', { title: 'Create account', errors: {}, form: {} });
};

exports.register = async function (req, res, next) {
  try {
    const password = String(req.body.password || '');
    const user = new User({ name: req.body.name, email: req.body.email });

    if (password.length < 8) {
      return res.status(400).render('auth/register', {
        title: 'Create account',
        errors: { password: 'Password must have at least 8 characters' },
        form: req.body
      });
    }

    // bcrypt turns the password into a hash. It cannot be turned back
    user.passwordHash = await bcrypt.hash(password, 10);
    await user.save();

    saveUserInSession(req, user);
    res.redirect('/trips');
  } catch (err) {
    let errors = null;
    if (err.name === 'ValidationError') {
      errors = getErrors(err);
    }
    if (err.code === 11000) { // MongoDB: this unique value already exists
      errors = { email: 'This email is already registered' };
    }
    if (!errors) {
      return next(err);
    }
    res.status(400).render('auth/register', { title: 'Create account', errors: errors, form: req.body });
  }
};

exports.showLogin = function (req, res) {
  res.render('auth/login', { title: 'Log in', error: null, form: {} });
};

exports.login = async function (req, res, next) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    const user = await User.findOne({ email: email });
    // compare() makes a hash of the typed password and checks if it is the same
    const isCorrect = user && await bcrypt.compare(password, user.passwordHash);

    if (!isCorrect) {
      return res.status(400).render('auth/login', {
        title: 'Log in',
        error: 'Wrong email or password',
        form: req.body
      });
    }
    saveUserInSession(req, user);
    res.redirect('/trips');
  } catch (err) {
    next(err);
  }
};

exports.logout = function (req, res) {
  req.session.destroy(function () {
    res.redirect('/');
  });
};

// the session remembers who the user is between requests
function saveUserInSession(req, user) {
  req.session.user = { id: user._id, name: user.name, role: user.role };
}

// middleware/auth.js : who can open a page

// only for logged-in users
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

// only for the administrator
function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    const error = new Error('Only an administrator can open this page');
    error.status = 403;
    return next(error);
  }
  next();
}

module.exports = { requireLogin, requireAdmin };

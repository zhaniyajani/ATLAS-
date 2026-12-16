// middleware/errorHandler.js : the 404 page and the error page

// runs when no route has answered
function notFound(req, res) {
  res.status(404).render('error', { title: 'Not found', status: 404, message: 'This page is not on the map' });
}

// Express knows that this is an error handler because it has 4 arguments
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;

  // a wrong id in the address, for example /trips/abc
  if (err.name === 'CastError') {
    status = 404;
    message = 'This page is not on the map';
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    status = 400;
    message = 'The photo must be smaller than 5 MB';
  }
  // we did not expect this error: details go to the terminal, not to the user
  if (status === 500) {
    console.log(err);
    message = 'Something went wrong. Please try again later';
  }

  res.status(status).render('error', { title: 'Error', status: status, message: message });
}

module.exports = { notFound, errorHandler };

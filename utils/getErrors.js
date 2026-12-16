// utils/getErrors.js : takes a Mongoose validation error and returns
// simple messages for the form: { title: 'Enter a title', endDate: '...' }
module.exports = function (err) {
  const errors = {};
  for (const field in err.errors) {
    // CastError: the value has a wrong type, for example text instead of a date
    if (err.errors[field].name === 'CastError') {
      errors[field] = 'This value is not correct';
    } else {
      errors[field] = err.errors[field].message;
    }
  }
  return errors;
};

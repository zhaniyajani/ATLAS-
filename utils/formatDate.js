// utils/formatDate.js : 2027-04-23 becomes "23 April 2027"
// Dates are saved without time, as midnight in UTC.
// timeZone: 'UTC' is needed so that the day does not move in another time zone.
module.exports = function (date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
};

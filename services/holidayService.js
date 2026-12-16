// services/holidayService.js : requests to the Nager.Date API
// The same API as in the project Holiday Planner
const axios = require('axios');

// Result: [{ date: '2027-01-01', name: "New Year's Day", localName: 'Capodanno' }, ...]
async function getHolidays(countryCode, year) {
  const url = 'https://date.nager.at/api/v3/PublicHolidays/' + year + '/' + countryCode;
  const response = await axios.get(url, { timeout: 5000 });
  const holidays = response.data || [];
  // global: true means a holiday of the whole country, not of one region
  return holidays.filter(function (holiday) {
    return holiday.global;
  });
}

module.exports = { getHolidays };

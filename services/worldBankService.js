// services/worldBankService.js : requests to the World Bank API
// The same API as in the project Country Compare
const axios = require('axios');

// Asks for the newest value of one indicator for many countries at once
// codes: ['ITA', 'JPN'], the API wants them as "ITA;JPN"
// Result: [{ code: 'ITA', value: 0.98, year: 2024 }, ...]
async function getLatestValues(codes, indicator) {
  const url = 'https://api.worldbank.org/v2/country/' + codes.join(';') + '/indicator/' + indicator;
  // mrnev=1 : the most recent value that is not empty
  const response = await axios.get(url, {
    params: { format: 'json', mrnev: 1, per_page: 100 },
    timeout: 15000
  });

  // the answer has 2 parts: [0] is information about the page, [1] is the data
  const rows = response.data[1] || [];
  return rows.map(function (row) {
    return { code: row.countryiso3code, value: row.value, year: Number(row.date) };
  });
}

module.exports = { getLatestValues };

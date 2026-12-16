// utils/formatNumber.js : makes numbers easier to read
// 58952704 becomes "58.95M", 15855.4 becomes "15,855", 3.6512 becomes "3.65"
module.exports = function (item) {
  // some countries have no data for some indicators
  if (!item || item.value === undefined) {
    return 'No data';
  }
  const n = item.value;
  if (n >= 1000000) {
    return (n / 1000000).toFixed(2) + 'M';
  }
  if (n >= 100) {
    return Math.round(n).toLocaleString('en-US');
  }
  return n.toFixed(2);
};

// config/indicators.js : the five World Bank indicators from the project Country Compare
// field: the name of the field in the Country model
// code: the name of the indicator in the World Bank API
const INDICATORS = [
  {
    field: 'tourism',
    code: 'ST.INT.RCPT.XP.ZS',
    name: 'Tourism receipts',
    unit: '% of exports',
    help: 'How much of the money from abroad is brought by visitors.'
  },
  {
    field: 'homicides',
    code: 'VC.IHR.PSRC.P5',
    name: 'Intentional homicides',
    unit: 'per 100,000 people',
    help: 'One of the few safety numbers that can be compared. Lower is safer.'
  },
  {
    field: 'inflation',
    code: 'FP.CPI.TOTL.ZG',
    name: 'Inflation',
    unit: '% per year',
    help: 'How fast prices grow.'
  },
  {
    field: 'exchange',
    code: 'PA.NUS.FCRF',
    name: 'Exchange rate',
    unit: 'local money for 1 US$',
    help: 'How much local money you get for one dollar.'
  },
  {
    field: 'population',
    code: 'SP.POP.TOTL',
    name: 'Population',
    unit: 'people',
    help: 'Helps to understand how big the country is.'
  }
];

module.exports = INDICATORS;

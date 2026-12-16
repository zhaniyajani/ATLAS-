const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const countryController = require('../controllers/countryController');
const holidayController = require('../controllers/holidayController');

router.get('/', homeController.showHome);
router.get('/compare', countryController.compare);       // /compare?country1=ITA&country2=JPN
router.get('/holidays', holidayController.showHolidays); // /holidays?country=ITA&year=2027

module.exports = router;

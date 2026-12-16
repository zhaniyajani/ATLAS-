const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// REST API: the same data, but as JSON
router.get('/countries', apiController.getCountries);
router.get('/countries/:code', apiController.getCountry);

module.exports = router;

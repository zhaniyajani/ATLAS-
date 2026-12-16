const express = require('express');
const router = express.Router();
const countryController = require('../controllers/countryController');

router.get('/', countryController.list);
router.get('/:code', countryController.show); // /countries/ITA

module.exports = router;

const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const activityController = require('../controllers/activityController');
const { requireLogin } = require('../middleware/auth');

// trips are personal, so every route below needs a login
router.use(requireLogin);

router.get('/', tripController.list);
router.get('/new', tripController.showNew); // must be above /:id
router.post('/', tripController.create);
router.get('/:id', tripController.show);
router.get('/:id/edit', tripController.showEdit);
router.post('/:id/edit', tripController.update);
router.post('/:id/delete', tripController.remove);

// activities live inside a trip
router.get('/:id/activities/new', activityController.showNew);
router.post('/:id/activities', activityController.create);
router.get('/:id/activities/:activityId/edit', activityController.showEdit);
router.post('/:id/activities/:activityId/edit', activityController.update);
router.post('/:id/activities/:activityId/delete', activityController.remove);

module.exports = router;

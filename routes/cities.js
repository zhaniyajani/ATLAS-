const express = require('express');
const router = express.Router();
const cityController = require('../controllers/cityController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// everybody can read about cities, only the administrator can change them
router.get('/', cityController.list);
router.get('/new', requireAdmin, cityController.showNew); // must be above /:id
router.post('/', requireAdmin, upload.single('image'), cityController.create);
router.get('/:id', cityController.show);
router.get('/:id/edit', requireAdmin, cityController.showEdit);
router.post('/:id/edit', requireAdmin, upload.single('image'), cityController.update);
router.post('/:id/delete', requireAdmin, cityController.remove);

module.exports = router;

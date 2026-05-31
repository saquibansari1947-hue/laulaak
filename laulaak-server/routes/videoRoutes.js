const express = require('express');
const router = express.Router();
const { getVideos, createVideo, deleteVideo } = require('../controllers/videoController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/').get(getVideos).post(protect, admin, createVideo);
router.route('/:id').delete(protect, admin, deleteVideo).put(protect, admin, require('../controllers/videoController').updateVideo);

module.exports = router;

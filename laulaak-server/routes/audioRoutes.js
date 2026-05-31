const express = require('express');
const router = express.Router();
const { getAudios, createAudio, deleteAudio } = require('../controllers/audioController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/').get(getAudios).post(protect, admin, upload.single('audio'), createAudio);
router.route('/:id').delete(protect, admin, deleteAudio).put(protect, admin, upload.single('audio'), require('../controllers/audioController').updateAudio);

module.exports = router;

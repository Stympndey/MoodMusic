const express = require('express');
const router = express.Router();
const { getRecommendations, getAiRecommendations } = require('../controllers/spotifyController');
const { searchYoutube } = require('../controllers/youtubeController');

router.get('/search-yt', searchYoutube);
router.post('/ai-recommend', getAiRecommendations);
router.get('/:mood', getRecommendations);

module.exports = router;

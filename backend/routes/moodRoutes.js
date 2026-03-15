const express = require('express');
const router = express.Router();
const { detectMood } = require('../controllers/moodController');

router.post('/', detectMood);

module.exports = router;

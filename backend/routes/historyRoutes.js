const express = require('express');
const router = express.Router();
const { getHistory, saveHistory, clearHistory, deleteHistoryById } = require('../controllers/historyController');

router.get('/', getHistory);
router.post('/', saveHistory);
router.delete('/', clearHistory);
router.delete('/:id', deleteHistoryById);

module.exports = router;

const History = require('../models/History');

let inMemoryHistory = [];
let useInMemory = false;

const isMongoConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch {
    return false;
  }
};

const getHistory = async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json(inMemoryHistory.slice().reverse());
    }
    const history = await History.find().sort({ timestamp: -1 }).limit(50);
    return res.json(history);
  } catch (err) {
    console.error('History fetch error:', err.message);
    return res.json(inMemoryHistory.slice().reverse());
  }
};

const saveHistory = async (req, res) => {
  const { mood, songs, inputText } = req.body;

  if (!mood || !songs) {
    return res.status(400).json({ error: 'mood and songs are required.' });
  }

  const entry = { mood, songs, inputText, timestamp: new Date() };

  try {
    if (!isMongoConnected()) {
      inMemoryHistory.push({ ...entry, _id: Date.now().toString() });
      return res.status(201).json({ message: 'Saved to memory (MongoDB not connected)', entry });
    }
    const newEntry = new History(entry);
    await newEntry.save();
    return res.status(201).json(newEntry);
  } catch (err) {
    console.error('History save error:', err.message);
    inMemoryHistory.push({ ...entry, _id: Date.now().toString() });
    return res.status(201).json({ message: 'Saved to memory fallback', entry });
  }
};

const clearHistory = async (req, res) => {
  try {
    if (!isMongoConnected()) {
      inMemoryHistory = [];
      return res.json({ message: 'In-memory history cleared.' });
    }
    await History.deleteMany({});
    return res.json({ message: 'History cleared.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const deleteHistoryById = async (req, res) => {
  const { id } = req.params;
  try {
    if (!isMongoConnected()) {
      inMemoryHistory = inMemoryHistory.filter(item => item._id !== id);
      return res.json({ message: 'Entry removed from memory.' });
    }
    await History.findByIdAndDelete(id);
    return res.json({ message: 'Entry removed.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { getHistory, saveHistory, clearHistory, deleteHistoryById };

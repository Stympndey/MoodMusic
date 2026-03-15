const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  id: String,
  title: String,
  artist: String,
  album: String,
  image: String,
  preview_url: String,
  spotifyUrl: String,
  duration_ms: Number,
});

const historySchema = new mongoose.Schema({
  mood: {
    type: String,
    required: true,
  },
  inputText: String,
  songs: [songSchema],
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('History', historySchema);

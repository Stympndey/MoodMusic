const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const moodRoutes = require('./routes/moodRoutes');
const musicRoutes = require('./routes/musicRoutes');
const historyRoutes = require('./routes/historyRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/mood', moodRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/history', historyRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'MoodTune API is running 🎵' });
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moodtune';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️  Starting server without MongoDB (history will not persist)');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  });

module.exports = app;

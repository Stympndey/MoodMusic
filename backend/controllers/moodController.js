const Sentiment = require('sentiment');
const analyzer = new Sentiment();

const getMoodFromScore = (score, comparative) => {
  if (score >= 4) return 'Energetic';
  if (score >= 2) return 'Happy';
  if (score >= 0.5) return 'Relaxed';
  if (score >= -1) return 'Relaxed';
  if (score >= -3) return 'Sad';
  if (score >= -5) return 'Angry';
  return 'Lonely';
};

const keywordMoodMap = {
  love: 'Romantic',
  romance: 'Romantic',
  romantic: 'Romantic',
  valentine: 'Romantic',
  heart: 'Romantic',
  miss: 'Romantic',
  crush: 'Romantic',
  party: 'Party',
  club: 'Party',
  dance: 'Party',
  night: 'Party',
  celebrate: 'Party',
  weekend: 'Party',
  lonely: 'Lonely',
  alone: 'Lonely',
  isolated: 'Lonely',
  solitude: 'Lonely',
  empty: 'Lonely',
  energetic: 'Energetic',
  pump: 'Energetic',
  workout: 'Energetic',
  gym: 'Energetic',
  hyped: 'Energetic',
  hype: 'Energetic',
  angry: 'Angry',
  furious: 'Angry',
  rage: 'Angry',
  frustrated: 'Angry',
  annoyed: 'Angry',
  hate: 'Angry',
  calm: 'Relaxed',
  chill: 'Relaxed',
  peaceful: 'Relaxed',
  serene: 'Relaxed',
  nature: 'Relaxed',
  tired: 'Relaxed',
  sad: 'Sad',
  depressed: 'Sad',
  unhappy: 'Sad',
  cry: 'Sad',
  pain: 'Sad',
};

const detectMood = (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Please provide a text input.' });
  }

  const lowerText = text.toLowerCase();

  for (const [keyword, mood] of Object.entries(keywordMoodMap)) {
    if (lowerText.includes(keyword)) {
      return res.json({ mood, score: 0, text });
    }
  }

  const result = analyzer.analyze(text);
  const mood = getMoodFromScore(result.score, result.comparative);

  return res.json({
    mood,
    score: result.score,
    comparative: result.comparative,
    text,
  });
};

module.exports = { detectMood };

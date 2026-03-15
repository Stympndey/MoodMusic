const yts = require('yt-search');

const searchYoutube = async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Query required' });

  try {
    const r = await yts(q);
    const video = r.videos[0];
    if (!video) return res.status(404).json({ error: 'No video found' });

    res.json({
      url: video.url,
      title: video.title,
      thumbnail: video.thumbnail,
      duration: video.duration.timestamp
    });
  } catch (err) {
    console.error('YT Search Error:', err);
    res.status(500).json({ error: 'Search failed' });
  }
};

module.exports = { searchYoutube };

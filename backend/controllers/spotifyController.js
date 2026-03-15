const axios = require('axios');
const NodeCache = require('node-cache');
const musicPool = require('../data/musicPool');
const Sentiment = require('sentiment');
const analyzer = new Sentiment();

const tokenCache = new NodeCache({ stdTTL: 3300 });

// Mapping words to Spotify genres for AI extraction
const genreKeywords = {
  'pop': 'pop', 'dance': 'dance', 'electronic': 'edm', 'rock': 'rock', 'hiphop': 'hip-hop',
  'jazz': 'jazz', 'classical': 'classical', 'acoustic': 'acoustic', 'chill': 'chill',
  'heavy': 'metal', 'sad': 'sad', 'happy': 'happy', 'party': 'party-reggaeton',
  'gym': 'work-out', 'workout': 'work-out', 'study': 'study', 'focus': 'study',
  'sleep': 'sleep', 'romance': 'romance', 'love': 'romance', 'piano': 'piano',
  'guitar': 'guitar', 'ambient': 'ambient', 'techno': 'techno', 'house': 'house',
  'blues': 'blues', 'country': 'country', 'indie': 'indie', 'funk': 'funk'
};

const MOOD_IMAGES = {
  Happy: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop&q=80',
  Sad: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop&q=80',
  Relaxed: 'https://images.unsplash.com/photo-1445370012356-8573baf9ad35?w=400&h=400&fit=crop&q=80',
  Energetic: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop&q=80',
  Angry: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&q=80',
  Romantic: 'https://images.unsplash.com/photo-1516589174184-c6858b1a274a?w=400&h=400&fit=crop&q=80',
  Lonely: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=400&fit=crop&q=80',
  Party: 'https://images.unsplash.com/photo-1514525253344-f81fdd0db721?w=400&h=400&fit=crop&q=80',
};

const getSpotifyToken = async () => {
  const cached = tokenCache.get('token');
  if (cached) return cached;
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  
  if (!clientId || !clientSecret || clientId === 'your_spotify_client_id_here') {
    return null; // Silent null to trigger fallback
  }

  try {
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const response = await axios.post('https://accounts.spotify.com/api/token', 'grant_type=client_credentials', {
      headers: { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    const token = response.data.access_token;
    tokenCache.set('token', token);
    return token;
  } catch (err) {
    console.error('Spotify token error:', err.message);
    return null;
  }
};

const formatTrack = (track) => ({
  id: track.id,
  title: track.name,
  artist: track?.artists?.map((a) => a.name).join(', ') || 'Unknown Artist',
  album: track?.album?.name || 'Unknown Album',
  image: track?.album?.images?.[0]?.url || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  preview_url: track.preview_url,
  spotifyUrl: track?.external_urls?.spotify || null,
  duration_ms: track.duration_ms,
});

const getAiRecommendations = async (req, res) => {
  // Support both POST (body) and GET (params as text)
  const text = req.body?.text || req.params?.mood || 'Relaxed';
  
  try {
    const analysis = analyzer.analyze(text);
    const lowerText = text.toLowerCase();
    
    // Determine a "vibe" name for UI
    let vibe = 'Personalized Aura';
    if (analysis.score > 5) vibe = 'Radiant Euphoria';
    else if (analysis.score < -5) vibe = 'Deep Reflection';
    else if (/party|club|rave|celebrate/i.test(text)) vibe = 'High Velocity Pulse';

    const token = await getSpotifyToken();
    
    // IF NO TOKEN OR ERROR: Fallback to the local pool
    if (!token) {
       const simpleMood = analysis.score > 2 ? 'Happy' : analysis.score < -2 ? 'Sad' : 'Relaxed';
       return res.json({ 
         mood: vibe, 
         songs: getMockSongs(simpleMood),
         isMock: true 
       });
    }

    // AI Logic for Spotify query extraction
    let seedGenres = [];
    for (const [kw, genre] of Object.entries(genreKeywords)) {
      if (lowerText.includes(kw)) seedGenres.push(genre);
    }
    if (seedGenres.length === 0) seedGenres = ['pop', 'chill'];

    const targetValence = Math.max(0, Math.min(1, 0.5 + (analysis.score / 20)));
    const targetEnergy = /fast|loud|hype|party|gym|run/i.test(text) ? 0.8 : 0.5;

    const resp = await axios.get('https://api.spotify.com/v1/recommendations', {
      headers: { Authorization: `Bearer ${token}` },
      params: { 
        seed_genres: seedGenres.slice(0, 5).join(','),
        limit: 10,
        target_valence: targetValence.toFixed(2),
        target_energy: targetEnergy.toFixed(2),
        min_popularity: 40
      },
    });

    const songs = resp.data.tracks.map(formatTrack);
    
    // Ensure we ALWAYS return at least some songs
    if (!songs || songs.length === 0) {
      return res.json({ 
        mood: vibe, 
        songs: getMockSongs('Relaxed'),
        isMock: true 
      });
    }

    return res.json({ mood: vibe, songs });

  } catch (err) {
    console.error('Emergency local backup initiated:', err.message);
    return res.json({ 
      mood: 'Resilient Echoes', 
      songs: getMockSongs('Relaxed'),
      isMock: true 
    });
  }
};

const getRecommendations = async (req, res) => {
  const { mood } = req.params;
  req.body = { text: mood };
  return getAiRecommendations(req, res);
};

const getMockSongs = (mood) => {
  const moodData = musicPool[mood] || musicPool['Relaxed'];
  const english = getRandomSongsFromPool(moodData.en, mood, 5);
  const hindi = getRandomSongsFromPool(moodData.hi, mood, 5);
  return [...english, ...hindi];
};

const getRandomSongsFromPool = (pool, mood = 'Relaxed', count = 5) => {
  if (!pool || pool.length === 0) return [];
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map((s, i) => {
    const [title, artist] = s.split(' – ');
    return {
      id: `v3-${Math.random().toString(36).substr(2, 9)}`,
      title: title || s,
      artist: artist || 'Various Artists',
      image: MOOD_IMAGES[mood] || MOOD_IMAGES['Relaxed'],
      preview_url: null,
      spotifyUrl: null
    };
  });
};

module.exports = { getRecommendations, getAiRecommendations };

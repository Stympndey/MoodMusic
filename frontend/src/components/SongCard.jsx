import { motion } from 'framer-motion';
import { Music, Music2 } from 'lucide-react';

export const MOOD_EMOJIS = {
  Happy: '😄',
  Sad: '😢',
  Relaxed: '😌',
  Energetic: '⚡',
  Angry: '😤',
  Romantic: '❤️',
  Lonely: '🏚️',
  Party: '🎉'
};

const SongCard = ({ song, index }) => {
  const handleSpotifyRedirect = () => {
    // 1. Try direct deep link from Spotify API
    const url = song.spotifyUrl || song.spotify_url;
    if (url && url !== 'https://open.spotify.com') {
      window.open(url, '_blank');
    } else {
      // 2. Powerful fallback search: Construct a targeted query to "find" the exact music
      const query = encodeURIComponent(`track:${song.title} artist:${song.artist}`);
      window.open(`https://open.spotify.com/search/${query}`, '_blank');
    }
  };

  return (
    <motion.div
      className="glass-panel"
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px var(--accent-purple-glow)"
      }}
      onClick={handleSpotifyRedirect}
      style={{
        padding: '1.5rem',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: '0.3s ease'
      }}
    >
      {/* Background Icon Watermark */}
      <div style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.05, transform: 'rotate(-15deg)' }}>
        <Music2 size={120} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 1 }}>
        <div style={{ maxWidth: '80%' }}>
          <motion.h3 
            style={{ 
              fontSize: '1.4rem', 
              fontWeight: 800, 
              marginBottom: '4px',
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {song.title}
          </motion.h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{song.artist}</p>
        </div>
        <span style={{ fontSize: '1.2rem', opacity: 0.5, fontWeight: 900 }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', zIndex: 1 }}>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn-premium"
          style={{ 
            padding: '10px 18px', 
            borderRadius: '12px', 
            background: 'var(--accent-cyan)',
            boxShadow: '0 4px 15px var(--accent-cyan-glow)',
            color: '#000',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onClick={(e) => { e.stopPropagation(); handleSpotifyRedirect(); }}
        >
          <Music size={18} fill="currentColor" />
          <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>LISTEN ON SPOTIFY</span>
        </motion.button>
      </div>

      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '4px', 
          background: `linear-gradient(90deg, ${index % 2 === 0 ? 'var(--accent-purple)' : 'var(--accent-cyan)'}, transparent)` 
        }} 
      />
    </motion.div>
  );
};

export default SongCard;

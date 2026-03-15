import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Plus, Volume2, Sparkles } from 'lucide-react';
import SongCard from '../components/SongCard';
import { getAiMusicRecommendations, saveHistory } from '../services/api';
import { useTheme } from '../context/ThemeContext';

function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();
  const { updateMoodTheme } = useTheme();
  const hasInitialized = useRef(false);

  const [songs, setSongs] = useState([]);
  const [mood, setMood] = useState('');
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDiscovery = useCallback(async (vibe = 'Chill') => {
    setLoading(true);
    setError('');
    try {
      const data = await getAiMusicRecommendations(vibe);
      setSongs(data.songs || []);
      setMood(data.mood || vibe);
      updateMoodTheme(data.mood || vibe);
    } catch (err) {
      setError('Connection failure. Using local backup frequencies...');
    } finally {
      setLoading(false);
    }
  }, [updateMoodTheme]);

  useEffect(() => {
    if (hasInitialized.current) return;
    
    if (location.state?.songs) {
      setSongs(location.state.songs || []);
      setMood(location.state.mood || 'Curated Vibe');
      setInputText(location.state.inputText || '');
      updateMoodTheme(location.state.mood || '');
      setLoading(false);
    } else {
      // Direct navigation fallback: Load a fresh "Discovery" mix
      loadDiscovery('Discovery Mix');
    }
    
    hasInitialized.current = true;
  }, [location.state, updateMoodTheme, loadDiscovery]);

  const handleRefresh = async () => {
    setLoading(true);
    setError('');
    try {
      const query = inputText || mood || 'New Vibes';
      const data = await getAiMusicRecommendations(query);
      setSongs(data.songs || []);
      setMood(data.mood || 'New Atmosphere');
      updateMoodTheme(data.mood || '');
      try { await saveHistory(data.mood, data.songs, query); } catch (_err) { console.error(_err); }
    } catch (err) {
      setError('Connection failure. Retrying spectral scan...');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-premium" style={{ paddingTop: '10rem', paddingBottom: '10rem', minHeight: '100vh' }}>
      <motion.header 
        className="glass-panel"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ 
          padding: '3rem', 
          borderRadius: '40px', 
          marginBottom: '5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '300px', height: '300px', background: 'var(--accent-purple)', filter: 'blur(60px)', opacity: 0.1 }} />
        
        <div style={{ zIndex: 1 }}>
          <motion.div 
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}
          >
            <Sparkles size={18} className="text-gradient" />
            <span style={{ fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              Sonic Blueprint
            </span>
          </motion.div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '0.5rem' }}>
            The <span className="text-gradient">{mood || 'Unknown'}</span> Spectrum.
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 500 }}>
            Curated frequency matching for your current aura.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', zIndex: 1 }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-premium"
            style={{ background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}
            onClick={handleRefresh}
            disabled={loading}
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Recalculating...' : 'Regenerate'}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-premium"
            onClick={() => navigate('/')}
          >
            <Plus size={20} />
            New Feeling
          </motion.button>
        </div>
      </motion.header>

      {error && (
        <motion.div 
          className="glass-panel"
          style={{ padding: '1rem 2rem', borderRadius: '16px', color: '#ff4444', marginBottom: '3rem', borderLeft: '4px solid #ff4444' }}
        >
          {error}
        </motion.div>
      )}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10rem 0' }}>
            <motion.div 
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--glass-border)', borderTopColor: 'var(--accent-purple)', marginBottom: '2rem' }}
            />
            <h2 style={{ color: 'var(--text-secondary)' }}>Synthesizing Sonic Paths...</h2>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '2rem' }}>
            <AnimatePresence>
              {songs.length > 0 ? songs.map((song, i) => (
                <SongCard key={song.id || `temp-${i}`} song={song} index={i} />
              )) : (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '5rem' }}>
                   <p style={{ color: 'var(--text-dim)' }}>No frequencies found. Try recalibrating your Aura.</p>
                </div>
              )}
            </AnimatePresence>
        </div>
      )}

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        style={{ marginTop: '10rem', textAlign: 'center', opacity: 0.3 }}
      >
        <Volume2 size={48} style={{ marginBottom: '1rem' }} />
        <p style={{ fontWeight: 600, letterSpacing: '4px' }}>AUDIOPHILE GRADE CURATION</p>
      </motion.div>
    </main>
  );
}

export default Recommendations;

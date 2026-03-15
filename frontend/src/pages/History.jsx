import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2, Music2, ExternalLink, Calendar } from 'lucide-react';
import { getHistory, deleteHistory } from '../services/api';
import { useTheme } from '../context/ThemeContext';

function History() {
  const navigate = useNavigate();
  const { updateMoodTheme } = useTheme();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updateMoodTheme('');
    fetchHistory();
  }, [updateMoodTheme]);

  const fetchHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (_err) {
      console.error(_err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHistory(id);
      setHistory(history.filter(item => item._id !== id));
    } catch (_err) {
      console.error(_err);
    }
  };

  return (
    <main className="container-premium" style={{ paddingTop: '10rem', paddingBottom: '10rem' }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '4rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
          <Clock size={18} className="text-gradient" />
          <span style={{ fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
            Temporal Log
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
          Your Sonic <span className="text-gradient">Echoes</span>.
        </h1>
      </motion.div>

      {loading ? (
        <div style={{ padding: '5rem 0' }}>
           <h2 style={{ color: 'var(--text-dim)' }}>Loading your legacy...</h2>
        </div>
      ) : history.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem', borderRadius: '32px', textAlign: 'center' }}>
          <Music2 size={64} style={{ opacity: 0.1, marginBottom: '1.5rem' }} />
          <h3 style={{ marginBottom: '1rem' }}>The silence is deafening.</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Explore new moods to start building your history.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '2rem' }}>
          <AnimatePresence>
            {history.map((item, i) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel"
                style={{ 
                  padding: '2rem', 
                  borderRadius: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '2rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div style={{ 
                      width: '60px', 
                      height: '60px', 
                      borderRadius: '16px', 
                      background: 'var(--glass-bg-subtle)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      border: '1px solid var(--glass-border)',
                      fontSize: '1.2rem',
                      color: 'var(--accent-cyan)'
                  }}>
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{item.mood}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Calendar size={14} /> {new Date(item.timestamp).toLocaleDateString()}
                       </span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Music2 size={14} /> {item.songs.length} Tracks
                       </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: 'var(--glass-bg-hover)' }}
                    whileTap={{ scale: 0.9 }}
                    className="glass-panel"
                    style={{ padding: '10px 20px', borderRadius: '12px', color: 'var(--text-primary)', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                    onClick={() => navigate('/recommendations', { state: { mood: item.mood, songs: item.songs, inputText: item.inputText } })}
                  >
                    View Mix
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1, color: '#ff4444' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(item._id)}
                    style={{ padding: '10px', borderRadius: '12px', background: 'transparent', color: 'var(--text-dim)', border: 'none', cursor: 'pointer' }}
                  >
                    <Trash2 size={20} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}

export default History;

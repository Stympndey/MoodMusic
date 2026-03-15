import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Music } from 'lucide-react';
import { getAiMusicRecommendations, saveHistory } from '../services/api';

import { useTheme } from '../context/ThemeContext';

const SAMPLE_PROMPTS = [
  { text: 'Euphoric and ready to conquer!', emoji: '⚡', color: 'var(--accent-cyan)' },
  { text: 'Feeling alone in a crowded room', emoji: '🏚️', color: 'var(--accent-purple)' },
  { text: 'Neon lights and late night party vibes', emoji: '🎉', color: 'var(--accent-cyan)' },
  { text: 'A slow morning with coffee and jazz', emoji: '☕', color: 'var(--accent-orange)' },
  { text: 'Heartbroken and missing someone', emoji: '❤️', color: 'var(--accent-pink)' },
];

function Home() {
  const navigate = useNavigate();
  const { updateMoodTheme } = useTheme();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { updateMoodTheme(''); }, [updateMoodTheme]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!text.trim()) { setError('Tell us how you feel...'); return; }
    setError('');
    setLoading(true);

    try {
      // Direct AI Analysis and music synthesis
      const response = await getAiMusicRecommendations(text);
      updateMoodTheme(response.mood); // The AI now returns its own vibe name
      
      try { await saveHistory(response.mood, response.songs, text); } catch (_err) { console.error(_err); }

      navigate('/recommendations', {
        state: { mood: response.mood, songs: response.songs, inputText: text },
      });
    } catch (_err) {
      setError(_err.response?.data?.error || 'Intelligence engine is offline. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-premium" style={{ paddingTop: '10rem', paddingBottom: '10rem' }}>
      <div className="asymmetric-grid">
        {/* Left Side: Text & Brand */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span className="glass-panel" style={{ padding: '6px 16px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent-cyan)' }}>
              Sonic Intelligence
            </span>
          </motion.div>

          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '2rem' }}>
            Decode your <br />
            <span className="text-gradient">Emotional</span> Aura.
          </h1>
          
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: '1.6', marginBottom: '3rem' }}>
            MoodTune uses spectral analysis to translate your thoughts into a handcrafted 10-song journey. No templates, just pure vibe.
          </p>

          <form onSubmit={handleSubmit} style={{ position: 'relative', maxWidth: '600px' }}>
            <motion.div 
              className="glass-panel"
              style={{ padding: '8px', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}
              whileFocus={{ scale: 1.02 }}
            >
              <textarea
                className="mood-textarea"
                placeholder='How does your soul feel today?'
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={loading}
                style={{ 
                  margin: 0, 
                  border: 'none', 
                  background: 'transparent', 
                  minHeight: '140px', 
                  fontSize: '1.3rem',
                  padding: '1.5rem'
                }}
              />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem 1rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                   <motion.div whileHover={{ y: -3 }}><Sparkles size={18} className="text-gradient" /></motion.div>
                   <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dim)' }}>AI Mode Active</span>
                </div>
                
                <button
                  type="submit"
                  className="btn-premium"
                  disabled={loading || !text.trim()}
                  style={{ padding: '0.8rem 2rem' }}
                >
                  {loading ? 'Synthesizing...' : <><Send size={18} /> Reveal Aura</>}
                </button>
              </div>
            </motion.div>
            
            {error && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                style={{ position: 'absolute', bottom: '-30px', left: '20px', color: '#ff4444', fontSize: '0.9rem', fontWeight: 600 }}
              >
                {error}
              </motion.p>
            )}
          </form>

          <div style={{ marginTop: '4rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {SAMPLE_PROMPTS.map((p, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05, backgroundColor: 'var(--glass-bg-hover)' }}
                onClick={() => setText(p.text)}
                style={{
                  background: 'var(--glass-bg-subtle)',
                  border: `1px solid ${p.color}44`,
                  padding: '10px 18px',
                  borderRadius: '14px',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{p.emoji}</span> {p.text.split(' ').slice(0, 3).join(' ')}...
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Right Side: Visuals */}
        <motion.section 
          style={{ position: 'relative', height: '100%', minHeight: '500px' }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Floating Glass Squares */}
          <motion.div 
            className="glass-panel"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ 
              position: 'absolute', 
              top: '10%', 
              right: '10%', 
              width: '280px', 
              height: '280px', 
              borderRadius: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
              zIndex: 2
            }}
          >
             <AnimatePresence mode='wait'>
                <motion.div
                  key={loading}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                >
                  {loading ? '🧠' : '🎧'}
                </motion.div>
             </AnimatePresence>
          </motion.div>

          <motion.div 
            className="glass-panel"
            animate={{ 
              y: [0, 30, 0],
              x: [0, -20, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ 
              position: 'absolute', 
              bottom: '10%', 
              left: '5%', 
              width: '180px', 
              height: '180px', 
              borderRadius: '30px',
              borderWidth: '2px',
              borderColor: 'var(--accent-cyan)',
              zIndex: 1
            }}
          />

          <motion.div 
             style={{ 
               position: 'absolute', 
               top: '40%', 
               left: '30%', 
               width: '100px', 
               height: '100px', 
               borderRadius: '50%',
               background: 'var(--accent-orange)',
               filter: 'blur(30px)',
               opacity: 0.3
             }}
             animate={{ scale: [1, 1.2, 1] }}
             transition={{ duration: 5, repeat: Infinity }}
          />
        </motion.section>
      </div>
    </main>
  );
}

export default Home;

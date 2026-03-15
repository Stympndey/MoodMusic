import { useRef } from 'react';
import { motion } from 'framer-motion';
import ReactPlayer from 'react-player';
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2, Music2, Youtube } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';

const MusicPlayer = () => {
  const { currentSong, isPlaying, togglePlay, volume, setVolume, setIsPlaying, isLoading } = usePlayer();
  const playerRef = useRef(null);

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 200, x: '-50%' }}
      animate={{ y: 0, x: '-50%' }}
      className="glass-panel"
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        width: 'calc(100% - 4rem)',
        maxWidth: '1000px',
        padding: '1.2rem 2rem',
        borderRadius: '24px',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 20px var(--accent-purple-glow)',
        border: '1px solid var(--glass-border)'
      }}
    >
      {/* Off-screen Player Engine (display:none can block autoplay) */}
      <div style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}>
        <ReactPlayer
          ref={playerRef}
          url={currentSong.preview_url}
          playing={isPlaying}
          volume={volume}
          playsinline
          width="100%"
          height="100%"
          config={{
            youtube: { 
               playerVars: { 
                 autoplay: 1,
                 controls: 0,
                 showinfo: 0,
                 rel: 0,
                 modestbranding: 1
               } 
            }
          }}
          onEnded={() => setIsPlaying(false)}
          onBuffer={() => console.log('Player buffering...')}
          onReady={() => console.log('Player ready')}
          onError={(e) => console.error('Playback Error:', e)}
        />
      </div>

      {/* Info Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1.5 }}>
        <motion.div 
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              flexShrink: 0
            }}
        >
          {isLoading ? <div className="animate-spin" style={{ fontSize: '1.5rem' }}>🌀</div> : <Music2 size={28} color="white" />}
        </motion.div>
        <div style={{ overflow: 'hidden' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentSong.title}
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentSong.artist}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <motion.button whileHover={{ scale: 1.2 }} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <SkipBack size={22} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }} 
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            disabled={isLoading}
            style={{ 
              width: '56px', 
              height: '56px', 
              borderRadius: '50%', 
              background: isLoading ? 'var(--text-dim)' : 'var(--text-primary)', 
              color: 'var(--bg-deep)', 
              border: 'none', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              cursor: isLoading ? 'not-allowed' : 'pointer', 
              boxShadow: '0 4px 15px rgba(255,255,255,0.2)' 
            }}
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" style={{ marginLeft: '4px' }} />}
          </motion.button>

          <motion.button whileHover={{ scale: 1.2 }} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <SkipForward size={22} />
          </motion.button>
        </div>
      </div>

      {/* Utilities */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1.5, justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '130px' }}>
          <Volume2 size={20} color="var(--text-dim)" />
          <input 
             type="range" 
             min="0" 
             max="1" 
             step="0.01" 
             value={volume} 
             onChange={(e) => setVolume(parseFloat(e.target.value))}
             style={{ 
               flex: 1, 
               accentColor: 'var(--accent-cyan)',
               cursor: 'pointer'
             }}
          />
        </div>
        <Maximize2 size={20} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
      </div>
    </motion.div>
  );
};

export default MusicPlayer;

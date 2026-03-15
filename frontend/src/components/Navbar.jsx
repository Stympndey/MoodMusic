import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Music, History, Layout, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const location = useLocation();
  const { isLightMode, toggleTheme } = useTheme();

  const links = [
    { path: '/', label: 'Aura', icon: <Layout size={20} /> },
    { path: '/recommendations', label: 'Mix', icon: <Music size={20} /> },
    { path: '/history', label: 'Past', icon: <History size={20} /> },
  ];

  return (
    <motion.nav 
      className="nav-premium glass-panel"
      initial={{ y: -100, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Link to="/" className="nav-brand" style={{ textDecoration: 'none', color: 'inherit' }}>
        <motion.div 
          whileHover={{ rotate: 10 }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Music className="text-gradient" size={28} />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>MoodTune</span>
        </motion.div>
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        {links.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            className={`nav-link-premium ${location.pathname === link.path ? 'active' : ''}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {link.icon}
              <span>{link.label}</span>
            </div>
          </Link>
        ))}
      </div>

      <motion.button 
        className="btn-theme-toggle"
        onClick={toggleTheme}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ border: 'none', background: 'transparent', color: 'var(--text-primary)' }}
      >
        {isLightMode ? <Sun size={20} /> : <Moon size={20} /> }
      </motion.button>
    </motion.nav>
  );
};

export default Navbar;

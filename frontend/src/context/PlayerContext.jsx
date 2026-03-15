import React, { createContext, useContext, useState } from 'react';
import { searchYoutube } from '../services/api';

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isLoading, setIsLoading] = useState(false);

  const playSong = async (song) => {
    setIsPlaying(false); // Reset current playback
    setIsLoading(true);
    setCurrentSong({ ...song, loading: true });
    
    try {
      // Automatically search YouTube for a real stream
      const ytData = await searchYoutube(`${song.title} ${song.artist}`);
      setCurrentSong({
        ...song,
        preview_url: ytData.url, // Use YT URL as the stream
        ytTitle: ytData.title,
        loading: false
      });
      setIsPlaying(true);
    } catch (err) {
      console.error('Playback setup failed:', err);
      // Fallback to original preview_url if YT search fails
      setCurrentSong({ ...song, loading: false });
      setIsPlaying(!!song.preview_url);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <PlayerContext.Provider value={{ 
      currentSong, 
      isPlaying, 
      playSong, 
      togglePlay, 
      volume, 
      setVolume,
      setIsPlaying,
      isLoading
    }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext);

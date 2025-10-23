import React, { createContext, useState, useRef, useEffect } from 'react';
import { Platform } from 'react-native';
import Sound from 'react-native-sound';
import { songs } from '../data/tracks';

Sound.setCategory('Playback');

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);

  const soundRef = useRef(null);
  const intervalRef = useRef(null);

  const repeatRef = useRef(repeat);
  const shuffleRef = useRef(shuffle);

  useEffect(() => { repeatRef.current = repeat; }, [repeat]);
  useEffect(() => { shuffleRef.current = shuffle; }, [shuffle]);

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
      if (soundRef.current) soundRef.current.release();
    };
  }, []);

  const startPositionTracking = (sound) => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (sound && isPlaying) {
        sound.getCurrentTime((seconds) => {
          setPosition(seconds);
        });
      }
    }, 500);
  };

  const playSong = (song, index = null) => {
    if (!song) return;
    if (soundRef.current) {
      soundRef.current.stop();
      soundRef.current.release();
      soundRef.current = null;
    }

    setPosition(0);
    setIsPlaying(false);

    const basePath = Platform.OS === 'android' ? '' : Sound.MAIN_BUNDLE;
    const sound = new Sound(song.file, basePath, (error) => {
      if (error) {
        console.log('Error loading sound', error);
        return;
      }

      const dur = sound.getDuration();
      setDuration(dur);
      setCurrentSong(song);
      if (index !== null) setCurrentIndex(index);

      setIsPlaying(true);
      soundRef.current = sound;
      sound.play((success) => {
        clearInterval(intervalRef.current);
        if (success) {
          if (repeatRef.current) {
            playSong(song, index); 
          } else if (shuffleRef.current) {
            playRandom(index);
          } else {
            playNext();
          }
        } else {
          console.log('Playback failed');
        }
      });
      startPositionTracking(sound);
    });
  };

  const playNext = () => {
    let nextIndex = (currentIndex + 1) % songs.length;
    playSong(songs[nextIndex], nextIndex);
  };

  const playPrev = () => {
    let prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    playSong(songs[prevIndex], prevIndex);
  };

  const playRandom = (current = currentIndex) => {
    if (songs.length <= 1) return;
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === current);
    playSong(songs[randomIndex], randomIndex);
  };

  const togglePlayPause = () => {
    if (!soundRef.current) return;
    const sound = soundRef.current;
    if (isPlaying) {
      sound.pause();
      clearInterval(intervalRef.current);
      setIsPlaying(false);
    } else {
      sound.play((success) => {
        clearInterval(intervalRef.current);
        if (success) {
          if (repeatRef.current) playSong(currentSong, currentIndex);
          else if (shuffleRef.current) playRandom(currentIndex);
          else playNext();
        }
      });
      setIsPlaying(true);
      startPositionTracking(sound);
    }
  };

  const stopSong = () => {
    if (soundRef.current) {
      soundRef.current.stop();
      clearInterval(intervalRef.current);
      setPosition(0);
      setIsPlaying(false);
    }
  };

  const seekTo = (newPosition) => {
    if (soundRef.current && duration > 0) {
      soundRef.current.setCurrentTime(newPosition);
      setPosition(newPosition);
      if (isPlaying) startPositionTracking(soundRef.current);
    }
  };
  
  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        currentIndex,
        isPlaying,
        position,
        duration,
        repeat,
        setRepeat,
        shuffle,
        setShuffle,
        playSong,
        togglePlayPause,
        stopSong,
        playNext,
        playPrev,
        seekTo,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

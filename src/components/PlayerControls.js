import React, { useContext } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PlayerContext } from '../context/PlayerContext';
import { songs } from '../data/tracks';

export default function PlayerControls({ currentIndex, setCurrentIndex }) {
  const {isPlaying, togglePlayPause, playSong, setRepeat, repeat, shuffle, setShuffle} = useContext(PlayerContext);

  const nextSong = () => { 
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
    playSong(songs[nextIndex]);
  };

  const prevSong = () => {
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    playSong(songs[prevIndex]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setShuffle(!shuffle)}>
        <Icon name="shuffle" size={30} color={shuffle ? '#1DB954' : '#fff'} />
      </TouchableOpacity>

      <TouchableOpacity onPress={prevSong}>
        <Icon name="skip-previous" size={40} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity onPress={togglePlayPause}>
        <Icon name={isPlaying ? 'pause-circle-filled' : 'play-circle-filled'} size={60} color="#1DB954" />
      </TouchableOpacity>

      <TouchableOpacity onPress={nextSong}>
        <Icon name="skip-next" size={40} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setRepeat(!repeat)}>
        <Icon name="repeat" size={30} color={repeat ? '#1DB954' : '#fff'} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  },
});

import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Slider from '@react-native-community/slider';
import { PlayerContext } from '../context/PlayerContext';
import { songs } from '../data/tracks';
import PlayerControls from '../components/PlayerControls';

export default function PlayerScreen({ route }) {
//   const { index } = route.params;
const index = route?.params?.index ?? 0;

  const { currentSong, duration } = useContext(PlayerContext);
  const [currentIndex, setCurrentIndex] = useState(index);
  const [progress, setProgress] = useState(0);
  const { position, seekTo } = useContext(PlayerContext);

  const formatTime = (time) => {
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p < duration ? p + 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [duration]);

  return (
    <View style={styles.container}>
      <Image source={currentSong?.cover || songs[currentIndex].cover} style={styles.cover} />
      <Text style={styles.title}>{currentSong?.title}</Text>
      <Text style={styles.artist}>{currentSong?.artist}</Text>

 <Slider
  style={{ width: '90%', height: 40 }}
  minimumValue={0}
  maximumValue={duration}
  value={position}
  minimumTrackTintColor="#1DB954"
  maximumTrackTintColor="#ccc"
  thumbTintColor="#1DB954"
  onSlidingComplete={(value) => seekTo(value)}
/>
      <View style={styles.timeContainer}>
        <Text style={styles.time}>{formatTime(progress)}</Text>
        <Text style={styles.time}>{formatTime(duration)}</Text>
      </View>

      <PlayerControls currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cover: {
    width: 300,
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  artist: { color: '#aaa', fontSize: 16, marginBottom: 20 },
  timeContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  time: { color: '#ccc' },
});

// components/MiniPlayer.js
import React, { useContext } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PlayerContext } from '../context/PlayerContext';
import { useNavigation } from '@react-navigation/native';

export default function MiniPlayer() {
  const { currentSong, isPlaying, togglePlayPause } = useContext(PlayerContext);
  const navigation = useNavigation();

  if (!currentSong) return null;

  return (
    <TouchableOpacity
      style={styles.wrapper}
      onPress={() => navigation.navigate('Player')}
      activeOpacity={0.95}
    >
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          <Image source={currentSong.cover} style={styles.cover} />
          <View style={styles.textContainer}>
            <Text numberOfLines={1} style={styles.title}>
              {currentSong.title}
            </Text>
            <Text numberOfLines={1} style={styles.artist}>
              {currentSong.artist}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation(); // prevents navigating
            togglePlayPause();
          }}
          style={styles.playButton}
        >
          <Icon
            name={isPlaying ? 'pause' : 'play-arrow'}
            size={32}
            color="#1DB954"
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    zIndex: 1000,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30,30,30,0.95)', // translucent dark
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  cover: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  artist: {
    color: '#BBBBBB',
    fontSize: 13,
    marginTop: 2,
  },
  playButton: {
    padding: 6,
  },
});

import React, { useContext } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { songs } from '../data/tracks';
import { PlayerContext } from '../context/PlayerContext';
import MiniPlayer from '../components/MiniPlayer'
export default function PlaylistScreen({ navigation }) {
  const {
    currentSong,
    playSong,
    togglePlayPause,
    isPlaying,
  } = useContext(PlayerContext);

  const renderItem = ({ item, index }) => {
    const isCurrent = currentSong?.id === item.id;
    return (
      <View
        style={[
          styles.songItem,
          isCurrent && styles.playingSong,
        ]}
      >
        <TouchableOpacity
          onPress={() => {
            playSong(item, index); 
          }}
        >
          <Image source={item.cover} style={styles.cover} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.infoContainer}
          onPress={() => navigation.navigate('Player', { index })}
        >
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.artist}>{item.artist}</Text>
        </TouchableOpacity>

        {isCurrent ? (
          <TouchableOpacity onPress={togglePlayPause}>
            <Icon
              name={isPlaying ? 'pause-circle-filled' : 'play-circle-filled'}
              size={36}
              color="#1DB954"
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => playSong(item, index)}>
            <Icon
              name="play-circle-outline"
              size={36}
              color="#fff"
            />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
      <MiniPlayer navigation={navigation} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomColor: '#333',
    borderBottomWidth: 1,
    borderRadius: 8,
  },
  cover: {
    width: 55,
    height: 55,
    borderRadius: 8,
    marginRight: 10,
  },
  infoContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  artist: { color: '#aaa', fontSize: 13 },
  playingSong: {
    backgroundColor: '#1DB95422',
  },
});

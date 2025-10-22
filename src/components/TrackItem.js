import React from 'react';
import {TouchableOpacity, View, Text, StyleSheet, Image} from 'react-native';

export default function TrackItem({track, isPlaying, onPress}) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Image source={track.artwork} style={styles.art} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{track.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{track.artist}</Text>
      </View>
      {isPlaying ? <Text style={styles.playing}>▶</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', padding: 12, alignItems: 'center'},
  art: {width: 56, height: 56, borderRadius: 6},
  info: {flex: 1, marginLeft: 12},
  title: {fontSize: 16, fontWeight: '600'},
  artist: {fontSize: 13, color: '#666'},
  playing: {marginLeft: 8, color: '#437057', fontWeight: '700'},
});

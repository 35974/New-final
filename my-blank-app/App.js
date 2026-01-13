import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, Alert, Text, TouchableOpacity, StyleSheet, StatusBar, Dimensions, Platform } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import YouTubePlayer from 'react-native-youtube-iframe';

const videos = [
  {
    title: 'FNAF 2 REMAKE',
    videoId: '0IDei_phueM',
    description: 'Dive in and watch gameplay of the FNAF 2 Remake!',
    randomOnDoubleTap: true
  },
  {
    title: 'Undertale animation tutorial',
    videoId: 'm9tI9vhFzkU',
    description: 'watch a youtube turorial so you can understand on how to make an undertale animation'
  },
  {
    title: 'crazy gta 5 moment',
    videoId: 'LnL55NBi1wk',
    description: 'a journey of a youtuber playing gta 5 with a chaos mod'
  },
  {
    title: 'beam ng drive',
    videoId: 'oyM3Esc9i7I',
    description: 'watch a youtuber and his friends drive and jump'
  },
  {
    title: 'imptractical jokers',
    videoId: 'YP0beE4ycJo',
    description: 'watch some funny moments from impractical jokers and watch them be wholesome in this scene'
  },
  {
    title: 'tech',
    videoId: 'wT9WUiZil-Q',
    description: 'watch 2 tech mit students talk about their inventions of a sign langauge glove to speak translater'
  },
  {
    title: 'guys legendy mc donalds order',
    videoId: 'KeHdheT5iwA',
    description: 'guy raps his mcdonalds order'
  },
  {
    title: 'guy in a book store',
    videoId: '9ydVAe9VWOg',
    description: 'a guy is trying to be confused to find a date'
  },
  {
    title: 'guy driving',
    videoId: 'aUm9J-yfUC0',
    description: 'guy is driving normally as he speed up but then he heard a radar decetor so he slowed down'
  },
  {
    title: 'guy bailing out a stranger',
    videoId: 'SGTjfTNMTTI',
    description: 'a guy was going to bail out a stranger until he found out what that did'
  },
];

function useOrientation() {
  const [orientation, setOrientation] = useState('PORTRAIT');
  useEffect(() => {
    const getOrientation = async () => {
      const o = await ScreenOrientation.getOrientationAsync();
      setOrientation(
        o === ScreenOrientation.Orientation.LANDSCAPE_LEFT || o === ScreenOrientation.Orientation.LANDSCAPE_RIGHT
          ? 'LANDSCAPE'
          : 'PORTRAIT'
      );
    };
    getOrientation();
    const sub = ScreenOrientation.addOrientationChangeListener((evt) => {
      const o = evt.orientationInfo.orientation;
      setOrientation(
        o === ScreenOrientation.Orientation.LANDSCAPE_LEFT || o === ScreenOrientation.Orientation.LANDSCAPE_RIGHT
          ? 'LANDSCAPE'
          : 'PORTRAIT'
      );
    });
    return () => ScreenOrientation.removeOrientationChangeListener(sub);
  }, []);
  return orientation;
}

const VideoDisplay = ({ video, orientation, playing, setPlaying }) => {
  const playerRef = useRef(null);
  const { width, height } = Dimensions.get('window');

  const onStateChange = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(false);
      Alert.alert('Video has ended!');
    }
  }, [setPlaying]);

  if (orientation === 'LANDSCAPE') {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <YouTubePlayer
          ref={playerRef}
          height={height}
          width={width}
          play={playing}
          videoId={video.videoId}
          onChangeState={onStateChange}
        />
        <TouchableOpacity style={styles.landscapeBtn} onPress={() => setPlaying((p) => !p)}>
          <Text style={styles.landscapeBtnText}>{playing ? 'Pause' : 'Play'}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  // Portrait
  return (
    <View style={styles.portraitContainer}>
      <YouTubePlayer
        ref={playerRef}
        height={width * 0.56}
        width={width * 0.98}
        play={playing}
        videoId={video.videoId}
        onChangeState={onStateChange}
        style={styles.portraitVideo}
      />
      <Text style={styles.portraitTitle}>{video.title}</Text>
      <Text style={styles.portraitDesc}>{video.description}</Text>
      <View style={styles.portraitBtnRow}>
        <TouchableOpacity style={styles.portraitBtn} onPress={() => setPlaying(true)}>
          <Text style={styles.portraitBtnText}>Play</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.portraitBtn} onPress={() => setPlaying(false)}>
          <Text style={styles.portraitBtnText}>Pause</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const MyVideoPlayer = () => {
  const [current, setCurrent] = useState(0);
  const [isRickroll, setIsRickroll] = useState(false);
  const [lastRegularIndex, setLastRegularIndex] = useState(0);
  const orientation = useOrientation();
  const lastTapRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const nextVideo = () => {
    setIsRickroll(false);
    setCurrent((c) => (c + 1) % videos.length);
    setPlaying(false);
  };
  const prevVideo = () => {
    setIsRickroll(false);
    setCurrent((c) => (c - 1 + videos.length) % videos.length);
    setPlaying(false);
  };

  const RICKROLL_VIDEO = {
    title: "Never Gonna Give You Up",
    videoId: "dQw4w9WgXcQ",
    description: "Rick Astley - Never Gonna Give You Up (Official Music Video)"
  };

  const handleNextArrowPress = () => {
    const now = Date.now();
    if (lastTapRef.current && now - lastTapRef.current < 300) {
      // Double tap detected
      if (!isRickroll) {
        setLastRegularIndex(current);
        setIsRickroll(true);
        setPlaying(true); // Play Rickroll automatically
      } else {
        setIsRickroll(false);
        setCurrent(lastRegularIndex);
        setPlaying(false); // Pause when returning
      }
      lastTapRef.current = null;
    } else {
      lastTapRef.current = now;
      setTimeout(() => {
        if (lastTapRef.current && Date.now() - lastTapRef.current >= 300) {
          nextVideo();
          lastTapRef.current = null;
        }
      }, 300);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: orientation === 'LANDSCAPE' ? '#000' : '#232946' }}>
      <StatusBar barStyle={orientation === 'LANDSCAPE' ? 'light-content' : 'dark-content'} backgroundColor={orientation === 'LANDSCAPE' ? '#000' : '#232946'} />
      <View style={orientation === 'LANDSCAPE' ? styles.landscapeNav : styles.portraitNav}>
        <TouchableOpacity onPress={prevVideo} style={styles.navBtn}>
          <Text style={styles.navBtnText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>Video {current + 1} / {videos.length}</Text>
        <TouchableOpacity onPress={handleNextArrowPress} style={styles.navBtn}>
          <Text style={styles.navBtnText}>{'>'}</Text>
        </TouchableOpacity>
      </View>
      <VideoDisplay
        video={isRickroll ? RICKROLL_VIDEO : videos[current]}
        orientation={orientation}
        playing={playing}
        setPlaying={setPlaying}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // Portrait styles
  portraitContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 24,
    backgroundColor: '#232946',
  },
  portraitVideo: {
    borderRadius: 18,
    marginBottom: 18,
    backgroundColor: '#000',
  },
  portraitTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fca311',
    marginBottom: 8,
    textAlign: 'center',
  },
  portraitDesc: {
    fontSize: 16,
    color: '#fffffe',
    marginBottom: 18,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  portraitBtnRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  portraitBtn: {
    backgroundColor: '#4f8cff',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  portraitBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // Navigation
  portraitNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 48 : 24,
    paddingBottom: 8,
    backgroundColor: '#232946',
  },
  navBtn: {
    backgroundColor: '#fca311',
    borderRadius: 20,
    padding: 8,
    minWidth: 40,
    alignItems: 'center',
  },
  navBtnText: {
    color: '#232946',
    fontWeight: 'bold',
    fontSize: 22,
  },
  navTitle: {
    color: '#fffffe',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  // Landscape styles
  landscapeNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 18 : 8,
    paddingBottom: 4,
    backgroundColor: '#000',
  },
  landscapeBtn: {
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -60 }],
    backgroundColor: '#fca311',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 32,
    alignItems: 'center',
    zIndex: 10,
  },
  landscapeBtnText: {
    color: '#232946',
    fontWeight: 'bold',
    fontSize: 20,
  },
});

export default MyVideoPlayer;
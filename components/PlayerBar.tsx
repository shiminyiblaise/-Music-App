import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { Play, Pause, SkipForward, Heart } from "lucide-react-native";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

export function PlayerBar() {
  const { currentTrack, isPlaying, pauseTrack, resumeTrack } = useMusicPlayer();

  if (!currentTrack) {
    return null;
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      resumeTrack();
    }
  };

  const openNowPlaying = () => {
    router.push("/now-playing");
  };

  return (
    <TouchableOpacity style={styles.container} onPress={openNowPlaying}>
      <View style={styles.trackInfo}>
        <Image source={{ uri: currentTrack.coverUrl }} style={styles.coverImage} />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {currentTrack.artist}
          </Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton}>
          <Heart color="#FFFFFF" size={20} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={handlePlayPause}>
          {isPlaying ? (
            <Pause color="#FFFFFF" size={24} fill="#FFFFFF" />
          ) : (
            <Play color="#FFFFFF" size={24} fill="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#282828",
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 8,
    justifyContent: "space-between",
  },
  trackInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  coverImage: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  artist: {
    fontSize: 12,
    color: "#B3B3B3",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
  },
  controlButton: {
    padding: 8,
  },
});
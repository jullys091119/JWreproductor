
import {
  useAudioPlayer,
  useAudioPlayerStatus,
  createAudioPlayer,
  setAudioModeAsync,
} from "expo-audio";

import { useEffect } from "react";

export default function useMusicPlayer() {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    async function configureAudio() {
      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          shouldPlayInBackground: true,
          interruptionMode: "doNotMix",
        });
      } catch (error) {
        console.error("Error configurando audio:", error);
      }
    }

    configureAudio();
  }, []);

  function playSong(albumTitle: string, title: string, url: string) {
    player.replace(url);

    player.setActiveForLockScreen(true, {
      title,
      albumTitle,
    });

    player.play();
  }

  function pauseSong() {
    player.pause();
  }

  function statusSong() {
    return status;
  }

  function resumeSong() {
    player.play();
  }

  function getDuration(time: any) {
    if (!time || isNaN(time)) return "00:00";

    const min = Math.floor(time / 60);
    const secs = Math.floor(time % 60);

    return `${min.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  function getNextSongDuration(url: string): Promise<number> {
    const nextPlayer = createAudioPlayer(url);

    return new Promise((resolve, reject) => {
      const subscription = nextPlayer.addListener(
        "playbackStatusUpdate",
        (status) => {
          if (status.isLoaded && status.duration > 0) {
            subscription.remove();
            resolve(status.duration);
            nextPlayer.remove();
          }
        }
      );

      nextPlayer.replace(url);
    });
  }

  return {
    playSong,
    pauseSong,
    getDuration,
    statusSong,
    getNextSongDuration,
    resumeSong,
  };
}

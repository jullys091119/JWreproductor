
import { useEffect, useState } from "react";
import styles from "../styles";
import { Image, Pressable, View } from "react-native";
import { Text } from "@/components/ui/text";
import { FlatList } from "@/components/ui/flat-list";
import { Box } from "@/components/ui/box";
import { Album, Download, HeartPlus } from "lucide-react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useSharedValue } from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";
import useMusicPlayer from "../hooks/useMusicPlayer";
import Reproductor from "./Reproductor";
import MiniReproductor from "./MiniReproductor";

export interface ItemsSongs {
  id: string;
  album: string;
  title: string;
  url: string;
  handlePlaySong: (id: string, album: string, title: string, url: string, pub: string) => void
  isPlaying: boolean;
  selected: string;
  pub: string;
}

interface Props {
  songs: ItemsSongs[];
  isOpenAlbum: boolean;
  setPubList: React.Dispatch<React.SetStateAction<ItemsSongs[]>>;
  setHideCarrusel: React.Dispatch<React.SetStateAction<boolean>>;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  musicPlayer: (url: string) => void;
  covers: {
    img: string;
    id: number;
    currentWallPaper: string;
    album: string;
    pub: string;
  }[];
  song: {
    title: string;
    url: string;
    album: string;

  } | null;
}

const ListSong = ({
  id,
  album,
  title,
  url,
  handlePlaySong,
  isPlaying,
  pub,
  cover
}: ItemsSongs & { cover?: string }) => (
  <Pressable
    onPress={() => handlePlaySong(id,album,title, url, pub,)}
    style={[
      styles.containerListSongs,
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: isPlaying
          ? 'rgba(80, 105, 155, 0.22)'
          : 'rgba(48, 65, 100, 0.10)',
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 4,
        borderWidth: 1,
        borderColor: isPlaying
          ? 'rgba(164, 171, 231, 0.25)'
          : 'transparent'
      }
    ]}
  >
    <Image
      source={cover ? { uri: cover } : undefined}
      style={{
        width: 48,
        height: 48,
        borderRadius: 8,
        marginRight: 12
      }}
    />
    <Text
      numberOfLines={1}
      style={[
        styles.listStyles,
        {
          flex: 1,
          flexShrink: 1,
          marginRight: 12,
          color: isPlaying ? '#D5D7FF' : '#E0E2EF',
          fontSize: 14,
          fontWeight: isPlaying ? '700' : '500'
        }
      ]}
    >
      {title}
    </Text>

    <Box style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
      <Download color="#AAA6B5" size={19} />
      <HeartPlus color="#FC718D" size={19} />
    </Box>
  </Pressable>
);

function PubListSongs({
  songs,
  isOpenAlbum,
  setPubList,
  setHideCarrusel,
  covers
}: Props) {
  const { playSong, pauseSong, statusSong, getDuration, getNextSongDuration, resumeSong} = useMusicPlayer();
  const status = statusSong();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selected, setSelected] = useState<string>("");
  const [reproductor, setReproductor] = useState<boolean>(false);
  const [song, setSong] = useState<ItemsSongs | null>(null);
  const [pub, setPub] = useState<string>("");
  const [nextSong, setNextSong] = useState<ItemsSongs | null>(null);
  const [duration, setDurations] = useState<Record<string, number>>({});

  const closeListX = useSharedValue(0);

  const hideListGesture = Gesture.Pan()
    .activeOffsetX(15)
    .failOffsetY([-15, 15])
    .onUpdate((e) => {
      if (isOpenAlbum) {
        closeListX.value = Math.floor(e.translationX);
      }
    })
    .onEnd(() => {
      if (closeListX.value > 0 && closeListX.value <= 150) {
        runOnJS(setPubList)([]);
        runOnJS(setHideCarrusel)(false);
      }
    });

  const currentIndex = songs.findIndex((index: any) => index.id === selected);
  
  const progress = status.duration > 0
    ? (status.currentTime / status.duration) * 100
    : 0;

  const handlePlaySong = (id: string, album: string,title: string, url: string, pub: string) => {
    setPub(pub);
    setSelected(id);
    playSong(album,title,url);
    setIsPlaying(true);
  };


  const handleNextSong = () => {
    playSong(songs[currentIndex + 1].album, songs[currentIndex + 1].title, songs[currentIndex + 1].url)
    setSelected(songs[currentIndex + 1].id);
    setSong(songs[currentIndex + 1]);
    setPub(songs[currentIndex + 1].pub);
    setIsPlaying(true);
  };

  const handlePrevSong = () => {
    if (songs.length >= 0) {
      playSong(songs[currentIndex + 1].album, songs[currentIndex + 1].title, songs[currentIndex - 1].url);
      setSelected(songs[currentIndex - 1].id);
      setSong(songs[currentIndex - 1]);
      setPub(songs[currentIndex - 1].pub);
      setIsPlaying(true);
    }
  };

  const handleOpenReproductor = () => {
    setReproductor(true);
    const currentSong = songs.find((i) => i.id === selected);
    if (currentSong) {
      setSong(currentSong);
    }
  };

  useEffect(() => {
    const next = songs[currentIndex + 1];
    setNextSong(next);
    if (next?.url && !duration[next.id]) {
      getNextSongDuration(next.url).then((duration) => {
        setDurations(prev => ({
          ...prev,
          [next.id]: duration
        }));
      });
    }
    if (isPlaying) {
      setSong(songs[currentIndex]);
    }
  }, [selected, songs, isPlaying]);

  useEffect(() => {
    if (status.didJustFinish && !status.playing) {
      const currentNextSong = songs[currentIndex + 1];
      setNextSong(currentNextSong);
      if (nextSong) {
        setPub(pub);
        setSelected(nextSong.id);
        setIsPlaying(true)
        playSong(songs[currentIndex + 1].album,songs[currentIndex + 1].title,nextSong.url,); 
      }
    }
  }, [status.didJustFinish])

  return (
    <>
      <GestureDetector gesture={hideListGesture}>
        <FlatList
          data={songs}
          renderItem={({ item }) => {
            const cover = covers.find(
              (album) => album.pub === item.pub
            )?.img;
            return (
              <View style={{ flex: 1 }}>
                <ListSong
                  id={item.id}
                  album={item.album}
                  title={item.title}
                  url={item.url}
                  handlePlaySong={handlePlaySong}
                  isPlaying={isPlaying && item.id === selected && pub === item.pub}
                  selected={selected}
                  pub={item.pub}
                  cover={cover}
                />
              </View>
            );
          }}
          keyExtractor={item => `${item.pub}-${item.id}`}
          style={{
            position: "absolute",
            top: 50,
            bottom: 0,
            left: 0,
            right: 0,
            marginBottom: 40,
            paddingHorizontal: 10
          }}
        />
      </GestureDetector>

      {song && !reproductor && (
        <MiniReproductor
          openReproductor={handleOpenReproductor}
          handleNextSong={handleNextSong}
          handlePrevSong={handlePrevSong}
          playSong={resumeSong}
          pauseSong={pauseSong}
          song={song}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          progress={progress}
        />
      )}

      {reproductor && (
        <Reproductor
          setReproductor={setReproductor}
          song={song}
          playSong={playSong}
          pauseSong={pauseSong}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          handleNextSong={handleNextSong}
          handlePrevSong={handlePrevSong}
          duration={getDuration(Math.max(0, status.duration - status.currentTime))}
          progress={(status.currentTime / status.duration) * 100}
          covers={covers.filter((item) => item.pub === song?.pub)}
          nextSong={nextSong}
          nextSongDuration={getDuration(nextSong?.id ? duration[nextSong.id] : duration)}
        />
      )}
    </>
  );
}

export default PubListSongs;

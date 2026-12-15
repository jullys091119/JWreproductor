import { useState, useEffect, useRef } from "react";
import { Text } from "@/components/ui/text";
import { BlurView } from 'expo-blur';
import { View, useWindowDimensions, ImageBackground } from "react-native";
import styles from "../styles";
import AlbumCover from "../components/AlbumCover"
import PubListSongs from "./PubListSongs";
import RadiusCircle from "./RadiusCircle";
import { getListSongs } from "../services/api";
import { getCovers} from "../services/api";
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";
import { ItemsSongs } from "./PubListSongs";
import useMusicPlayer from "../hooks/useMusicPlayer";
import { LinearGradient } from "expo-linear-gradient";



const MainComponent = () => {

  const [covers, setCovers] = useState<{ img: string; id: number, currentWallPaper: string, album: string, pub: string }[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<number>(0);
  const [wallpaper, setWallPaper] = useState<string>("");
  const [nameAlbum, setNameAlbum] = useState<string>("");
  const [hideCarrusel, setHideCarrusel] = useState(false);
  const [pubList, setPubList] = useState<ItemsSongs[]>([])
  const [isOpenAlbum, setIsOpenAlbum] = useState(false)

  const { height, width } = useWindowDimensions();
  const centerX = width / 2;
  const centerY = height / 2;

  const position = useSharedValue(0)

  const panGesture = Gesture.Pan()

    .onUpdate((e) => {
      position.value = e.translationY
    })

    .onEnd((e) => {
      if (e.translationY < 0) {
        if (selectedAlbum > 0) {
          runOnJS(setSelectedAlbum)(selectedAlbum - 1);
        }
      } else {
        if (selectedAlbum <= covers.length - 2) {
          runOnJS(setSelectedAlbum)(selectedAlbum + 1);
        }
      }
    })


  if (pubList.length > 0 && isOpenAlbum) {
    panGesture.enabled(false)
  }


  const handleGetAlbumList = async (pub: any) => {
    /* setSelectedAlbum(id - 1) */
    const list = await getListSongs(pub)
    setPubList(list)
    setIsOpenAlbum(true)
  }

  const getCoversData = async () => {
    const data = await getCovers()
    setCovers(data)
  }

  useEffect(() => {
    getCoversData()
  }, []);

  useEffect(() => {
    setSelectedAlbum(Math.floor(covers.length / 2))
  }, [covers])

  useEffect(() => {
    const currentWallPaper = covers.find((cover: any) => cover.id === selectedAlbum + 1);
    if (currentWallPaper?.img) {
      setNameAlbum(currentWallPaper.album)
      setWallPaper(currentWallPaper?.img)
    } else {
      setSelectedAlbum(Math.floor(covers.length / 2))
    }
  }, [selectedAlbum])


  return (
    <GestureDetector gesture={panGesture}>
      <View style={styles.container} >
        <LinearGradient
          colors={["#030303", "#111321", "#3F446D"]}
          locations={[0, 0.65, 1]}
          start={{ x: 0, y: 0.3 }}
          end={{ x: 2, y: 0 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "100%",
          }}
        />
        <LinearGradient
          colors={["#030303", "#111321", "#3F446D"]}
          locations={[0, 0.65, 1]}
          start={{ x: 0, y: 0.3 }}
          end={{ x: 2, y: 0 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "100%",
          }}
        />
        {!hideCarrusel && <RadiusCircle />}
        <ImageBackground
          imageStyle={{ opacity: 0.2 }}
          source={{ uri: !hideCarrusel ? wallpaper : "" }}
          style={{
            width: width,
            height: height,
          }}
          resizeMode="cover"
        >
          {isOpenAlbum && <PubListSongs
            songs={pubList}
            isOpenAlbum={isOpenAlbum}
            setPubList={setPubList}
            setHideCarrusel={setHideCarrusel}
            musicPlayer={useMusicPlayer}
            covers={covers}
          />}
          <BlurView
            intensity={0}
            blurMethod="dimezisBlurView"
          >
          </BlurView>
          <View style={styles.mainContent}>
            {!hideCarrusel && <Text style={styles.nameAlbum}>{nameAlbum}</Text>}

            {
              covers.map((cover, index) => {
                const currentSelected = selectedAlbum;

                const distance = index - currentSelected;
                const profundity = Math.abs(distance);

                // Curva horizontal
                const angle = distance * 25;
                const radianes = angle * Math.PI / 180;

                const radius = height * 0.55;

                const x = radius * (Math.cos(radianes) - 1);

                // Separación visual entre elementos
                const gap = 15;

                const yOffset =
                  profundity === 0 ? 0 :
                    profundity === 1
                      ? 150 + 75 + gap
                      : 150 + 75 + gap + 75 + 50 + gap;

                const y = Math.sign(distance) * yOffset;

                const desplazamientoX = hideCarrusel ? -340 : 77
                const positionX = centerX + x + desplazamientoX;
                const positionY = centerY + y;

                return (
                  <AlbumCover
                    key={cover.id}
                    img={cover.img}
                    positionX={positionX}
                    positionY={positionY}
                    onPress={() => {
                      setHideCarrusel(true);
                      handleGetAlbumList(cover.pub);
                    }}
                    index={index}
                    selected={selectedAlbum}
                    profundity={profundity}
                  />
                );
              })
            }
          </View>
        </ImageBackground>
      </View>
    </GestureDetector>
  )
}

export { MainComponent }
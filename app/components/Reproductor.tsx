import { Image } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronDown, EllipsisVertical, Heart, } from "lucide-react-native";
import { Shuffle, StepBack, StepForward, CirclePause, Repeat1, Play } from "lucide-react-native";
import { Pressable } from "react-native";
import styles from "../styles";
import Svg, { Circle, Path, SvgProps } from 'react-native-svg';


export default function Reproductor({ 
  setReproductor,
  song,
  playSong,
  pauseSong,
  isPlaying,
  setIsPlaying,
  handleNextSong,
  handlePrevSong,
  duration,
  progress,
  covers,
  nextSong,
  nextSongDuration
  }: any) {


  function SvgComponent(props: SvgProps) {
    const progressValue = Math.min(Math.max(progress, 0), 100);

    const radius = 45;
    const cx = 50;
    const cy = 50;

    const startAngle = 100;
    const endAngle = 440;

    const point = (angle: number) => ({
      x: cx + radius * Math.cos(angle * Math.PI / 180),
      y: cy + radius * Math.sin(angle * Math.PI / 180),
    });

    /*    const start = point(startAngle);
       const end = point(endAngle); */

    const totalAngle = endAngle - startAngle;
    const currentAngle =
      startAngle + totalAngle * progressValue / 100;

    /*  const progressEnd = point(currentAngle); */

    const createArc = (from: number, to: number) => {
      const p1 = point(from);
      const p2 = point(to);
      const angle = to - from;

      return `
            M ${p1.x} ${p1.y}
            A ${radius} ${radius} 0
            ${angle > 180 ? 1 : 0}
            1 ${p2.x} ${p2.y}
        `;
    };

    return (
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        {...props}
        style={{ position: "absolute" }}
      >
        <Path
          d={createArc(startAngle, endAngle)}
          stroke="rgba(95,171,227,0.20)"
          strokeWidth="1"
          fill="none"
        />

        {progressValue > 0 && (
          <Path
            d={createArc(startAngle, currentAngle)}
            stroke="#5FABE3"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </Svg>
    );
  }

  return (
    <Box
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#030303",
      }}
    >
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
        colors={["transparent", "#141827", "#252C49"]}
        locations={[0, 0.55, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "55%",
        }}
      />

      <HStack space="md" style={styles.headerReproductor}>
        <ChevronDown color="#ffffff" onPress={() => setReproductor(false)} />
        <EllipsisVertical color="#ffffff" />
      </HStack>

      <HStack style={styles.containerInfoSongs}>
        <Box style={{ maxWidth: 300 }}>
          <Text style={styles.albumName}>{song?.album}</Text>
          <Text>{song?.title}</Text>
        </Box>
        <Heart color="#ffffff" />
      </HStack>

      <HStack style={styles.containerProgress}>
        <Box style={styles.circleProgress}>

          <SvgComponent
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              zIndex: 2,
            }}
          />

          <Box style={styles.secondCircle}>
            <Image
              source={{ uri: covers[0]?.img }}
              style={{
                width: "90%",
                height: "90%",
                borderRadius: 200
              }}
            />
            <Box style={styles.thirdCircle} />
          </Box>

          <Text style={styles.duration}>
            {duration}
          </Text>

        </Box>
      </HStack>

      <Box style={styles.containerControls}>
        <Shuffle strokeWidth={1.25} color="white" size={25} fill="white" />
        <StepBack strokeWidth={1.25} color="white" size={25} onPress={() => handlePrevSong()} fill="white" />
        {isPlaying ? (
          <Pressable onPress={() => { pauseSong(); setIsPlaying(false) }} >
            <CirclePause size={70} strokeWidth={1.25} color="white" />
          </Pressable>
        ) : (
          <Pressable onPress={() => { playSong(song.url); setIsPlaying(true) }}>
            <Play size={70} strokeWidth={1.25} color="white" fill="white" />
          </Pressable>
        )}

        <StepForward strokeWidth={1.5} size={25} color="white" fill="white" onPress={() => handleNextSong()} />
        <Repeat1 size={25} strokeWidth={1.25} color="white" fill="white" />
      </Box>

      <Pressable onPress={handleNextSong}>
        <HStack style={styles.containerNextSong}>
          <Image
            source={{ uri: covers[0]?.img }}
            style={{ width: 48, height: 48, borderRadius: 6 }}
            alt="Carátula"
          />

          <VStack style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "bold" }}>
              {nextSong.title}
            </Text>
            <Text style={{ color: "#AAAAAA", fontSize: 12 }}>
              Próxima canción
            </Text>
          </VStack>

          <Text style={{ color: "#AAAAAA", fontSize: 13, marginRight: 12 }}>
            {nextSongDuration}
          </Text>

          <Play size={20} strokeWidth={1.25} color="white" fill="white" />
        </HStack>
      </Pressable>
    </Box>
  );
}

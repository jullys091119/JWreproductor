import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Pressable } from "react-native";
import { SkipBack, Play, Pause, SkipForward } from "lucide-react-native";

interface Reproductor {
  openReproductor: () => void;
  handleNextSong: () => void;
  handlePrevSong: () => void;
  playSong: (url: string) => void;
  pauseSong: () => void;
  isPlaying: boolean;
  song: {
    title: string;
    url: string;
    album: string;
  } | null
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  progress: number
}

export default function MiniReproductor({
  openReproductor,
  handleNextSong,
  handlePrevSong,
  playSong,
  pauseSong,
  isPlaying,
  setIsPlaying,
  song,
  progress
}: Reproductor) {

  const insets = useSafeAreaInsets();
  return (
    <Pressable
      onPress={openReproductor}
      style={{
        position: "absolute",
        bottom: insets.bottom,
        width: "100%",
      }}
    >
      <VStack
        className="bg-[#11151D] rounded-2xl overflow-hidden px-4 pt-3 pb-3"
        style={{
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.07)",
        }}
      >
        <HStack className="items-center gap-3">

          <VStack className="flex-1 justify-center gap-1">
            <Text
              className="text-white font-semibold text-sm"
              numberOfLines={1}
            >
              {song?.title}
            </Text>

            <Text className="text-[#9298A4] text-xs">
              {song?.album || ""}
            </Text>
          </VStack>

          <HStack className="items-center gap-5">

            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                handlePrevSong();
              }}
              hitSlop={10}
            >
              <SkipBack color="#D5D7DF" size={21} />
            </Pressable>

            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                setIsPlaying(prev => !prev);
                if (isPlaying) {
                  pauseSong()
                } else {
                  playSong(song?.url || "")
                }
              }}
              hitSlop={10}
            >
              {isPlaying
                ? <Pause color="#FFFFFF" size={25} fill="#FFFFFF" />
                : <Play color="#FFFFFF" size={25} fill="#FFFFFF" />
              }
            </Pressable>


            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                handleNextSong();
              }}
              hitSlop={10}
            >
              <SkipForward color="#D5D7DF" size={21} />
            </Pressable>

          </HStack>

        </HStack>

        <Box className="h-[3px] bg-white/10 rounded-full mt-3 overflow-hidden">
          <Box className="h-full bg-[#D96B7D] rounded-full" style={{
            width: `${progress}%`,
          }} />
        </Box>

      </VStack>
    </Pressable>
  );
}
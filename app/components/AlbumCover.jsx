import { useEffect } from "react"
import styles from "../styles"
import ImageCovers from "./ImageCovers"
import Animated, { useSharedValue, withTiming, useAnimatedStyle, Easing } from "react-native-reanimated"


function AlbumCover({
	img,
	positionX,
	positionY,
	onPress,
	index,
	selected,
	profundity,
}) {
	const x = useSharedValue(positionX);
	const y = useSharedValue(positionY);
	const animatedSize = useSharedValue(size);
	const size =
		profundity === 0 ? 200 :
			profundity === 1 ? 150 :
				100;

	useEffect(() => {
		x.value = withTiming(positionX, { duration: 500, easing: Easing.out(Easing.cubic) });
		y.value = withTiming(positionY, { duration: 500, easing: Easing.out(Easing.cubic) });
		animatedSize.value = withTiming(size, {
			duration: 500,
			easing: Easing.out(Easing.cubic)
		});
	}, [positionX, positionY])

	const animatedStyle = useAnimatedStyle(() => ({
		width: animatedSize.value,
		height: animatedSize.value,
		left: x.value - animatedSize.value / 2,
		top: y.value - animatedSize.value / 2 - 16,
		opacity: 1,
	}));
	return (
		<Animated.View onPress={onPress}
			style={[animatedStyle, styles.albumes]}
			key={index}
		>
			<ImageCovers img={img} index={index} selected={selected} profundity={profundity} />
		</Animated.View>
	)
}

export default AlbumCover
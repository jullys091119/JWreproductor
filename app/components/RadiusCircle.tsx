import { Box } from "@/components/ui/box";
import {Text} from "@/components/ui/text"
import styles from "../styles";
import { BlurView } from 'expo-blur';



function RadiusCircle() {
    return (
        <Box style={styles.containerRadius}>
            <BlurView
                intensity={50}
                style={{ width: 250, height: 250 , borderRadius: 200, overflow: "hidden"}}
            >
            </BlurView>

        </Box>
    )
}

export default RadiusCircle
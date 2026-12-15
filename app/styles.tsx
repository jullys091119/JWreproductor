import { StyleSheet } from "react-native";
import MiniReproductor from "./components/MiniReproductor";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: "relative",
        backgroundColor:"#191923"
    },
    albumes: {
        borderRadius: 100,
        overflow: "hidden",
        position: "absolute",
    },

    mainContent: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
    },
    containerRadius: {
        position: "absolute",
        top: "40%",
        right: 5,
        transform: [{ translateY: -50 }],
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        overflow: "hidden"
    },
    nameAlbum: {
        fontFamily: 'Montserrat-Medium',
        fontSize: 25,
        lineHeight: 30,
        maxWidth: 150,
        marginLeft: 10,
        flexWrap: 'wrap',
    },
    listStyles: {
        fontFamily: "Montserrat-Regular",
        fontSize: 18,
        lineHeight: 28,
        paddingHorizontal: 10,
    },
    separator: {
        width: '90%',
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignSelf: 'center',
        marginVertical: 12,
    },
    containerListSongs: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    selected: {
        backgroundColor: 'rgba(255, 255, 255, 0.06)',
        borderRadius: 10
    },
    MiniReproductor: {
        position: "absolute",
        bottom: 0,
        width: "100%"
    },
    headerReproductor: {
        display: "flex",
        justifyContent: "space-between",
        paddingTop: 60,
        paddingHorizontal: 10
    },
    containerInfoSongs: {
        display: "flex",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingTop: 30
    },
    containerProgress: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 80
    },
    containerControls: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    duration: {
        position: "absolute",
        bottom: 0,
        left: '45%'
    },

    circleProgress: {
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: "#25252B",
        position: "relative",
        justifyContent: "center",
        alignItems: "center",
    },
    secondCircle: {
        position: "absolute",
        width: "80%",
        height: "80%",
        borderRadius: 300,
        backgroundColor: "rgba(180, 195, 255, 0.06)",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },
    thirdCircle: {
        width: "30%",
        height: "30%",
        borderRadius: 150,
        borderWidth: 2,
        borderColor: "rgba(220,230,255,0.85)",
        position: "absolute",
        backgroundColor: " rgba(10,12,20,0.65)",
        shadowColor: "#FFFFFF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 8,
    },
    albumName: {
        fontSize: 20,
        marginVertical: 5
    },
    containerNextSong: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
        paddingVertical: 90
    }


})

export default styles
import  { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  SafeAreaView,
  Pressable,
} from "react-native";
import { colors } from "../../global/colors";

const menuItems = ["Actividades", "Socios", "Tienda", "Deportes"];

export default function HomeScreen({ navigation }) {
  const Navegar = (props) => {
    if (props === "Tienda") {
      navigation.navigate("Shop");
    } else {
      navigation.navigate("Nex");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <Pressable onPress={Navegar} key={index}>
            <ColorFillButton key={index} label={item} navigation={navigation} />
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );

  function ColorFillButton({ label }) {
    const fillAnim = useRef(new Animated.Value(0)).current;

    const handlePressIn = () => {
      Animated.timing(fillAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }).start();
    };

    const handlePressOut = () => {
      Animated.timing(fillAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: false,
      }).start();
    };

    const fillHeight = fillAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ["0%", "100%"],
    });

    return (
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => Navegar(label)}
      >
        <View style={styles.button}>
          <Animated.View style={[styles.fillOverlay, { height: fillHeight }]} />
          <Text style={styles.buttonText}>{label}</Text>
        </View>
      </Pressable>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
    alignItems: "center",
    justifyContent: "space-between",
  },

  menuContainer: {
    flex: 1,
    justifyContent: "center",
    width: "100%",
    paddingHorizontal: 20,
  },
  button: {
    height: 80,
    borderRadius: 20,
    marginVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.darkGray,
    overflow: "hidden", // importante para limitar el overlay dentro del botón
    position: "relative",
  },
  fillOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.yellow,
    zIndex: 0,
  },
  buttonText: {
    fontSize: 20,
    color: colors.white,
    fontWeight: "600",
    zIndex: 1,
  },
});

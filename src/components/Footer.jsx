import { StyleSheet, Text, View, Image } from "react-native";
import Entypo from "react-native-vector-icons/Entypo";
import Fontisto from "react-native-vector-icons/Fontisto";
import { colors } from "../global/colors";


const Footer = () => {
  return (
    <View style={styles.container}>
      <View style={styles.footer}>
        <View style={styles.redes} >
          <Entypo name="instagram" size={30} style={{ padding: 10, color:colors.white}} />
          <Entypo name="facebook" size={30}  style={{ padding: 10,  color:colors.white}}/>
          <Fontisto name="email" size={30}  style={{ padding: 10,  color:colors.white}}/>
        </View>
        <View style={StyleSheet.centerId}>
          <Image
            style={{ width: 130, height: 30 }}
            source={require("../icons/iamnahuel.png")}
          />
        </View>
      </View>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkBlue,
    height: 100,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 50,
  },
  redes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  derechos: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});

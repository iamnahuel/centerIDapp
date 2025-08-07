import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from "react-native";
import { colors } from "../../global/colors";
import Icon from "react-native-vector-icons/FontAwesome";


const Proximo = () => {


  return (
    <>
      (
        <View style={styles.carritoContainer}>
          <Icon name="android" size={80} color={colors.darkGray} />
          <Text style={styles.text}>Proximamente</Text>
        </View>
      )
    </>
  );
};

export default Proximo;

const styles = StyleSheet.create({
  text: {
    marginTop: 12,
    fontSize: 18,
    color: colors.darkGray,
    textAlign: "center",
  },
  carritoContainer: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },
});

import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { colors } from "../../global/colors";
import CameraIcon from "../../components/CameraIcon";
import { useState, useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import { useSelector, useDispatch } from "react-redux";
import { usePutProfilePictureMutation } from "../../services/user/userApi";
import { setProfilePicture } from "../../features/shop/userSlice";

/////////////////////////////////////////////////////////////

const ProfileScreen = () => {
  const localId = useSelector((state) => state.userReducer.localId);
  const image = useSelector((state) => state.userReducer.profilePicture);
  const user = useSelector((state) => state.userReducer.userEmail);
  const [triggerPutProfilePicture, result] = usePutProfilePictureMutation();
  
  const dispatch = useDispatch();

  const pickImage = async () => {
    // tomar foto con la camara
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled) {
      const imgBase64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
      dispatch(setProfilePicture(imgBase64));
      triggerPutProfilePicture({ localId: localId, image: imgBase64 });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.profileContainer}>
          <View style={styles.imageProfileContainer}>
            {image ? (
              <Image
                source={{ uri: image }}
                resizeMode="cover"
                style={styles.profileImage}
              />
            ) : (
              <Text style={styles.textProfilePlaceHolder}>
                {user.charAt(0).toUpperCase()}
              </Text>
            )}
            <Pressable
              onPress={pickImage}
              style={({ pressed }) => [
                { opacity: pressed ? 0.5 : 1 },
                styles.cameraIcon,
              ]}
            >
              <CameraIcon />
            </Pressable>
          </View>
        </View>

        <Text style={styles.nombre}>Alvarez, Facundo Nahuel</Text>
        <Text style={styles.socio}>Socio Nº 1423</Text>
        <TouchableOpacity style={styles.boton}>
          <Text style={styles.botonTexto}>MIS CUOTAS</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Campo label="Nombre:" valor="Facundo Nahuel" />
        <Campo label="Apellido:" valor="Alvarez" />
        <Campo label="Documento:" valor="34.475.558" />
        <Campo label="Género:" valor="Masculino" />
        <Campo label="Fecha Nacimiento:" valor="23/09/1989" />
        <Campo label="Correo:" valor={user} />
        <Campo label="Teléfono:" valor="2954-15212121" />
        <Campo label="Dirección:" valor="221B Baker Street" />
      </View>
    </ScrollView>
  );
};
const Campo = ({ label, valor }) => (
  <View style={styles.campo}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.valor}>{valor}</Text>
    <View style={styles.linea} />
  </View>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eeeeee",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
   profileContainer: {
    paddingTop: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  imageProfileContainer: {
    width: 128,
    height: 128,
    borderRadius: 128,
    backgroundColor: colors.purple,
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: {
    width: 128,
    height: 128,
    borderRadius: 128,
  },
   cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  textProfilePlaceHolder: {
    color: colors.white,
    fontSize: 48,
  },
  card: {
    backgroundColor: colors.white,
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#000",
    marginBottom: 15,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0000cc",
    marginBottom: 5,
  },
  socio: {
    color: "#888",
    marginBottom: 10,
  },
  boton: {
    backgroundColor: "#0000ff",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  botonTexto: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 13,
  },
  infoContainer: {
    backgroundColor: "#eeeeee",
    borderRadius: 16,
    padding: 20,
  },
  campo: {
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    color: colors.darkBlue,
    fontSize: 14,
    marginBottom: 4,
  },
  valor: {
    fontSize: 14,
    color: "#000",
  },
  linea: {
    marginTop: 8,
    height: 2.5,
    backgroundColor: colors.darkBlue,
  },
});

///////////////////////////////////////////////////////////
/*


  return (
    <View style={styles.profileContainer}>
      <View style={styles.imageProfileContainer}>
        {image ? (
          <Image
            source={{ uri: image }}
            resizeMode="cover"
            style={styles.profileImage}
          />
        ) : (
          <Text style={styles.textProfilePlaceHolder}>
            {user.charAt(0).toUpperCase()}
          </Text>
        )}
        <Pressable
          onPress={pickImage}
          style={({ pressed }) => [
            { opacity: pressed ? 0.9 : 1 },
            styles.cameraIcon,
          ]}
        >
          <CameraIcon />
        </Pressable>
      </View>
      <Text style={styles.profileData}>Email: {user}</Text>
    </View>
  );
};



const styles = StyleSheet.create({
  profileContainer: {
    paddingTop: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  imageProfileContainer: {
    width: 128,
    height: 128,
    borderRadius: 128,
    backgroundColor: colors.purple,
    justifyContent: "center",
    alignItems: "center",
  },
  textProfilePlaceHolder: {
    color: colors.white,
    fontSize: 48,
  },
  profileData: {
    paddingVertical: 16,
    fontSize: 16,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  profileImage: {
    width: 128,
    height: 128,
    borderRadius: 128,
  },
  mapContainer: {
    width: "100%",
    height: 240,
    overflow: "hidden",
    elevation: 5,
    marginBottom: 16,
  },
  map: {
    height: 240,
  },
  mapTitle: {
    fontWeight: "700",
  },
  placeDescriptionContainer: {
    flexDirection: "row",
    gap: 16,
  },
});

*/

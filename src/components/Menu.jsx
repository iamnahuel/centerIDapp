import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  Modal,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // para íconos
import { colors } from "../global/colors";
import { useSelector, useDispatch } from "react-redux";
import { clearSession } from "../db";
import { clearUser } from "../features/shop/userSlice";

const menuItems = [
  { label: "Mi perfil", icon: "person-outline" },
  { label: "Tienda", icon: "ticket-outline", funcion: "tienda" },
  { label: "Historia", icon: "business-outline" },
  { label: "Club", icon: "aperture-outline" },
  { label: "Cuotas", icon: "card-outline" },
  { label: "Socios", icon: "people-outline" },
  { label: "Cerrar sesión", icon: "log-out-outline", funcion: "cerrar" },
];

const Menu = ({ name, navigation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const image = useSelector((state) => state.userReducer.profilePicture);
  const user = useSelector((state) => state.userReducer.userEmail);

  //Funcion para cerrar sesion
  const dispatch = useDispatch();
  const handleClearSession = async () => {
    try {
      await clearSession();
      dispatch(clearUser());
    } catch {
      console.log("Hubo un error al limpiar la sesión");
    }
  };

  //funcion para indicar cada accion del menu, en este caso solo se desarrollo la de cerrar sesion
  const funcion = (item, navigation) => {
    if (item === "cerrar") {
      handleClearSession();
    } else {
      console.log("para mas opciones a desarrollar");
    }
  };
  return (
    <SafeAreaView>
      {/* Header */}
      <View style={styles.header}>
        <Image
          style={{ width: 122, height: 18 }}
          source={require("../icons/centerId.png")}
        />
        <TouchableOpacity onPress={() => setIsOpen(true)}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Menu Desplegado */}
      <Modal visible={isOpen} animationType="slide" transparent>
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setIsOpen(false)}
          >
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>
          <View style={styles.menuHeader}>
            <Text style={styles.userName}>{name} </Text>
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
          </View>

          <FlatList
            data={menuItems}
            keyExtractor={(item) => item.label}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => funcion(item.funcion)}
              >
                <View style={styles.menuItemContent}>
                  <Ionicons name={item.icon} size={20} color="#ccc" />
                  <Text style={styles.menuItemText}>{item.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Menu;

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.darkBlue,
    paddingTop: 60,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 100,
  },
  menuContainer: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 50,
  },
  menuHeader: {
    paddingHorizontal: 20,
    marginBottom: 20,
    position: "relative",
  },
  userName: {
    color: colors.yellow,
    fontWeight: "bold",
    fontSize: 16,
  },
  profileImage: {
    position: "absolute",
    right: 20,
    top: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  closeButton: {
    position: "absolute",
    right: 20,
    top: 10,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#333",
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  menuItemText: {
    color: "#fff",
    marginLeft: 10,
    fontSize: 15,
  },
});

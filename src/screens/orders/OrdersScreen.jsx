import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Pressable,
  ScrollView,
} from "react-native";
import { colors } from "../../global/colors";
import Icon from "react-native-vector-icons/FontAwesome";
import { useSelector, useDispatch } from "react-redux";
import { clearOrder } from "../../features/shop/cartSlice";
import { useEffect } from "react";

const OrdersScreen = () => {
  const dispatch = useDispatch();
  const order = useSelector((state) => state.cartReducer.order);
  const totalOrder = useSelector((state) => state.cartReducer.order);

  //del arry order, sacamos los productos solamente
  const rawObject = order[0];
  const productos = Object.keys(rawObject || {})
    .filter((key) => key !== "total") // excluye "total"
    .map((key) => rawObject[key]); // convierte los valores en array

  const FooterComponent = (item) => (
    <>
      {/* Calcular envío */}
      <View style={styles.envioBox}>
        <Icon name="truck" size={24} />
        <Text style={styles.envioTexto}>
          Calcular tiempos y costos de envío
        </Text>
      </View>

      {/* Forma de pago íconos */}
      <Text style={styles.titulo}>Forma de Pago</Text>
      <View style={styles.iconsPago}>
        <Image
          source={require("../../icons/mercado-pago.png")}
          style={styles.icon}
        />
        <Image
          source={require("../../icons/transfer.png")}
          style={styles.icon}
        />
        <Image
          source={require("../../icons/mastercard.png")}
          style={styles.icon}
        />
        <Image source={require("../../icons/visa.png")} style={styles.icon} />
      </View>

      {/* Totales */}
      <View style={styles.totalBox}>
        <View style={styles.totalColumn}>
          <Text style={styles.subtotal}>Subtotal</Text>
          <Text style={styles.subtotal}>IVA 21%</Text>
          <Text style={styles.total}>Total </Text>
        </View>
        <View style={styles.totalColumnRight}>
          <Text style={styles.valor}>${JSON.stringify(item.item * 0.79)}</Text>
          <Text style={styles.valor}>${item.item * 0.21}</Text>
          <Text style={styles.totalValor}>${item.item} </Text>
        </View>
      </View>

      {/* Botón Confirmar */}
      <Pressable style={styles.boton} onPress={() => dispatch(clearOrder())}>
        <Text style={styles.botonTexto}>Confirmar</Text>
      </Pressable>
      <Pressable
        style={styles.botonCancel}
        onPress={() => dispatch(clearOrder())}
      >
        <Text style={styles.botonTextoCancel}>Cancelar</Text>
      </Pressable>
    </>
  );

  const renderCartItem = ({ item }) => (
    <View style={styles.productoContainer}>
      <Image source={{ uri: `${item.mainImage}` }} style={styles.productoImg} />
      <View style={styles.productoInfo}>
        <Text style={styles.productoLabel}>{item.title} </Text>
        <Text style={styles.productoPrecio}>
          ${item.price * item.quantity}{" "}
        </Text>
      </View>
    </View>
  );

  return (
    <>
      {productos.length < 1 ? (
        <View style={styles.carritoContainer}>
          <Icon name="dollar-sign" size={80} color={colors.darkGray} />
          <Text style={styles.text}>No se genero ninguna orden</Text>
        </View>
      ) : (
        <FlatList
          data={productos}
          keyExtractor={(item) => item.id}
          renderItem={renderCartItem}
          ListHeaderComponent={
            <Text style={styles.titulo}>Resumen de su compra</Text>
          }
          ListFooterComponent={
            <FooterComponent item={JSON.stringify(totalOrder[0].total)} />
          }
        />
      )}
    </>
  );
};

export default OrdersScreen;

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
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  content: {
    padding: 16,
    alignItems: "center",
  },
  banner: {
    backgroundColor: "#0000ff",
    padding: 10,
    borderRadius: 20,
    marginBottom: 16,
  },
  envioGratis: {
    color: "#fff",
    fontWeight: "bold",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 8,
    color: "#444",
  },
  productoContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    marginVertical: 4,
    width: "100%",
    alignItems: "center",
  },
  productoImg: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginRight: 12,
  },
  productoInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
  },
  productoLabel: {
    fontSize: 12,
    fontWeight: "bold",
  },
  productoPrecio: {
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 12,
  },
  checkboxLabel: {
    marginLeft: 8,
    fontSize: 14,
  },
  envioBox: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 10,
    marginVertical: 10,
    width: "100%",
    justifyContent: "center",
    gap: 8,
  },
  envioTexto: {
    fontSize: 14,
  },

  iconsPago: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15, // si usás React Native >= 0.73
    marginTop: 10,
  },
  icon: {
    width: 60,
    height: 40,
    resizeMode: "contain",
  },
  totalBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 16,
    marginTop: 20,
  },

  totalColumn: {
    flexDirection: "column",
    gap: 8,
  },

  totalColumnRight: {
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
  },
  subtotal: {
    color: "#999",
  },
  valor: {
    color: "#444",
  },
  total: {
    fontWeight: "bold",
    fontSize: 18,
    marginTop: 6,
  },
  totalValor: {
    fontWeight: "bold",
    fontSize: 20,
  },
  boton: {
    marginTop: 16,
    backgroundColor: colors.darkBlue,
    padding: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  botonTexto: {
    color: colors.yellow,
    fontWeight: "bold",
    fontSize: 18,
  },
  botonCancel: {
    marginTop: 16,
    backgroundColor: "red",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  botonTextoCancel: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 18,
  },
});

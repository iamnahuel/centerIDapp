import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from "react-native";
import { colors } from "../../global/colors";
import FlatCards from "../../components/FlatCards";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useSelector, useDispatch } from "react-redux";
import {
  removeItems,
  clearCart,
  addOrder,
} from "../../features/shop/cartSlice";

const CartScreen = () => {
  const cartItems = useSelector((state) => state.cartReducer.cartItems);
  const order = useSelector((state) => state.cartReducer.order);
  const total = useSelector((state) => state.cartReducer.total);
  const dispatch = useDispatch();


  const handlePress = () => {
    dispatch(addOrder({ product: cartItems, total:total }));
    dispatch(clearCart());
  };

  const FooterComponent = () => (
    <View style={styles.footerContainer}>
      <Text style={styles.footerTotal}>Total: $ {total} </Text>
      {order.length > 0 ? (
        <>
          <Text style={styles.orderPendienteText}>
            Hay una orden sin finalizar
          </Text>
          <Text style={styles.orderPendienteTextInfo}>
            Para porder continur con esta compra, debe finalizar su orden pendiente o cancelarla.
          </Text>
        </>
      ) : (
        <Pressable onPress={handlePress} style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Finalizar compra</Text>
        </Pressable>
      )}
    </View>
  );

  const renderCartItem = ({ item }) => (
    <FlatCards style={styles.cartContainer}>
      <View>
        <Image
          source={{ uri: item.mainImage }}
          style={styles.cartImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.cartDescription}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.shortDescription}</Text>
        <Text style={styles.price}>Precio unitario: $ {item.price}</Text>
        <Text stlyle={styles.quantity}>Cantidad: {item.quantity}</Text>
        <Text style={styles.total}>Total: $ {item.quantity * item.price}</Text>
        <Pressable onPress={() => dispatch(removeItems(item.id))}>
          <Icon
            name="delete"
            size={24}
            color="#FC7A5E"
            style={styles.trashIcon}
          />
        </Pressable>
      </View>
    </FlatCards>
  );

  return (
    <>
      {cartItems.length > 0 ? (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          renderItem={renderCartItem}
          ListHeaderComponent={
            <Text style={styles.cartScreenTitle}>TU CARRITO</Text>
          }
          ListFooterComponent={<FooterComponent />}
        />
      ) : (
        <View style={styles.carritoContainer}>
          <Icon name="shopping-cart" size={80} color={colors.darkGray} />
          <Text style={styles.text}>Tu carrito esta vacio</Text>
        </View>
      )}
    </>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  cartContainer: {
    flexDirection: "row",
    padding: 20,
    justifyContent: "flex-start",
    margin: 16,
    alignItems: "center",
    gap: 10,
  },
  cartImage: {
    width: 80,
    height: 80,
  },
  cartDescription: {
    width: "80%",
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  description: {
    marginBottom: 16,
  },
  total: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "700",
  },
  trashIcon: {
    alignSelf: "flex-end",
    marginRight: 16,
  },
  footerContainer: {
    padding: 32,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  footerTotal: {
    fontSize: 16,
    fontWeight: "700",
  },
  confirmButton: {
    backgroundColor: "#FFD700",
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  confirmButtonText: {
    color: "#0000FF",
    fontSize: 18,
    fontWeight: "bold",
  },
  orderPendienteText: {
    color: "red",
    fontSize: 18,
    fontWeight: "bold",
  },
   orderPendienteTextInfo: {
    color: colors.darkGray,
    fontSize: 12,
    
  },
  cartScreenTitle: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    paddingVertical: 8,
    color: colors.darkBlue,
  },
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

import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useGetProductsByCategoryQuery } from "../../services/shop/shopApi";
import { colors } from "../../global/colors";

const ProductsScreen = ({ navigation }) => {
  const [productsFiltered, setProductsFiltered] = useState([]);
  const [keyword, setKeyword] = useState("");

  const category = useSelector((state) => state.shopReducer.categorySelected);

  const { width } = useWindowDimensions();

  const {
    data: productsFilteredByCategory,
    isLoading,
    error,
  } = useGetProductsByCategoryQuery(category.toLowerCase());

  useEffect(() => {
    if (keyword) {
      const productsFilterByKeword = productsFilteredByCategory.filter(
        (products) =>
          products.title.toLowerCase().includes(keyword.toLocaleLowerCase())
      );
      setProductsFiltered(productsFilterByKeword);
    } else {
      setProductsFiltered(productsFilteredByCategory);
    }
  }, [category, keyword, productsFilteredByCategory]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.mainImage }}
        alt={item.title}
        width="100%"
        height={width * 0.7}
        resizeMode="contain"
        style={styles.imagen}
      />
      <Text style={styles.nombre}>{item.title}</Text>
      <Text style={styles.precio}>${item.price}</Text>
      <Text style={styles.precioSocio}>Precio Socio ${item.price * 0.8}</Text>
      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Product", { product: item })}
      >
        <Text style={styles.botonTexto}>Ver producto</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={productsFiltered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray, // fondo gris claro
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  lista: {
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: colors.white,
    margin: 8,
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },
  imagen: {
    width: 100,
    height: 120,
    marginBottom: 10,
  },
  nombre: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.black,
  },
  precio: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.black,
  },
  precioSocio: {
    fontSize: 13,
    color: colors.darkBlue,
    fontWeight: "600",
  },
  boton: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 10,
  },
  botonTexto: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "bold",
  },
});


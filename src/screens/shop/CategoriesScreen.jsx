import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import FlatCards from "../../components/FlatCards";
import { useSelector, useDispatch } from "react-redux";
import {
  setCategorieSelected,
  filterProducts,
} from "../../features/shop/shopSlice";
import { useGetCategoriesQuery } from "../../services/shop/shopApi";
import { isLoading } from "expo-font";

const CategoriesScreen = ({ navigation }) => {
  const { data: categories, isLoading, error } = useGetCategoriesQuery();
 
  
  const dispatch = useDispatch();

  const renderCategoryItem = ({ item }) => (
    <Pressable
      onPress={() => {
        dispatch(setCategorieSelected(item.title));
        dispatch(filterProducts());
        navigation.navigate("Products");
      }}
    >
      <FlatCards>
        <View style={styles.categoryContainer}>
          <Text style={styles.titulo}>{item.title} </Text>
          <Image width={80} height={40} source={{ uri: item.image }} />
        </View>
      </FlatCards>
    </Pressable>
  );

  return (
    <View>
      <FlatList
        data={categories}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  titulo: {
    fontFamily: "Poppins-Black",
  },
});

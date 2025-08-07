import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../global/colors';

const FlatCards = ({children, style}) => {
  return (
    <View style={{...styles.container, ...style}}>
     {children}
    </View>
  )
}

export default FlatCards

const styles = StyleSheet.create({
container:{
    justifyContent:"center",
    backgroundColor:colors.lightGray,
    alignItems:"center",
    paddingVertical:24,
    marginVertical:12,
    shadowColor:colors.black,
    elevation:10
}
})
import { CommonActions, useNavigation } from "@react-navigation/native";
import { stylesGlobal } from "../theme/appTheme";
import { Image, Text, TouchableOpacity, View} from "react-native";
import React from 'react'

export const InicioScreen = () => {

  const navigation = useNavigation();


return (
  <View style={stylesGlobal.contenedor}>
    
    <Text style={stylesGlobal.text}>Bienvenido</Text>

    <Image
      style={stylesGlobal.imagen}
      source={{
        uri: 'https://tse3.mm.bing.net/th/id/OIP.lc46nl2BcF9Lj9XtEzrOhgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3'
      }}
    />

    <TouchableOpacity
      style={stylesGlobal.boton}
      onPress={() => navigation.dispatch(CommonActions.navigate('Pantalla1Screen'))}
    >
      <Text style={stylesGlobal.buttonText}>Acceder</Text>
    </TouchableOpacity>

  </View>
);
  
}





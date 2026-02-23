import { createStackNavigator } from '@react-navigation/stack';
import { Pantalla1Screen } from '../screens/Pantalla1Screen';
import { InicioScreen } from '../screens/InicioScreen';



const Stack = createStackNavigator();

export const StackNavigator=()=> {
  return (
    <Stack.Navigator> 
      <Stack.Screen name="Home" options={{headerShown:false}} component={InicioScreen} />
      <Stack.Screen name="Pantalla1Screen"  options={{ title: 'Dividir' }}  component={Pantalla1Screen} />
      
    </Stack.Navigator>
  )
} 
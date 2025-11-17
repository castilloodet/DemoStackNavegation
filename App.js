import { NavigationContainer } from '@react-navigation/native';
import Main from './components/Main';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Screen1 from './components/Screen1';
import Screen2 from './components/Screen2';

export default function App() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen
        name="Home" component={Main}/>
        <Stack.Screen
        name="Pantalla 1" component={Screen1}/>
        <Stack.Screen
        name="Pantalla 2" component={Screen2}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
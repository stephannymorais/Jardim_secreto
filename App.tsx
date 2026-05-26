//React Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';

//Ícones
import Ionicons from '@expo/vector-icons/Ionicons';

//Importação da Fonte
import { useFonts, Roboto_400Regular, Roboto_700Bold } from "@expo-google-fonts/roboto"

//Menu SOBRE
import TelaSobre from "./telas/Sobre"

//Menu PERFIL
import TelaPerfil from "./telas/Perfil"

//Menu PRODUTOS
import TelaProduto from "./telas/Produtos/Index"
import ListaProdutos from "./telas/mocks/listaProdutos"

function MenuProdutos(){
  return <TelaProduto {...ListaProdutos}/>
}

//MENU - BOTTOM TABS
const Tab = createBottomTabNavigator();

function Menu(){
  return <Tab.Navigator
            screenOptions={({route})=>({
              tabBarIcon:({focused, color, size})=>{
                let iconName: any;

                if(route.name==="Sobre"){
                  iconName = focused ? 'flower' : 'flower-outline';
                }else if(route.name==="Produtos"){
                  iconName = focused ? 'rose' : 'rose-outline';
                }else if(route.name==="Perfil"){
                  iconName = focused ? 'person' : 'person-outline';
                }
                return <Ionicons name={iconName} size={size} color={color}/>
              },
              headerShown: false,
              tabBarActiveTintColor: '#D12B64',
              tabBarInactiveTintColor: '#999999',
            })}
          >
            <Tab.Screen name="Sobre" component={TelaSobre}/>
            <Tab.Screen name="Produtos" component={MenuProdutos}/>
            <Tab.Screen name="Perfil" component={TelaPerfil}/>
        </Tab.Navigator>
}

export default function App() {

  //Carrega a fonte
  const [fonteCarregada] = useFonts({"FontePadrao": Roboto_400Regular, "FonteNegrito": Roboto_700Bold});

  //Verifica se a fonte foi carregada
  if(!fonteCarregada){
    return <View />
  }

  return <NavigationContainer>
            <Menu />
        </NavigationContainer>
  
}

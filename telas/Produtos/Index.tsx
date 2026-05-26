import { FlatList, View } from "react-native";

import Item from './item'
import Style from './estiloProd'

export default function Index({itens}:any){
    return <View style={Style.corFundo}>
                <FlatList
                    data={itens.lista}
                    renderItem={({item})=> <Item prod={item} />}
                    keyExtractor={(item) => item.id.toString()}/>
            </View>
}
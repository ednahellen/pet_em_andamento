import React from "react";
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Icon } from "react-native-vector-icons/FontAwesome";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Cachorro from "../categoria/Cachorro";
import Gato from "../categoria/Gato";
import Peixe from "../categoria/Peixe";
import Passaro from "../categoria/Passaro";



const Tab = createBottomTabNavigator();

export default () => {
    return(
        <Tab.Navigator>
            <Tab.Screen 
                options={{
                    tabBarIcon:({})=>(
                        <Icon source="dog" size={30} color="#ff0000ff"/>
                    )
            }}
                name="Cachorro"
                component={Cachorro}/>
                <Tab.Screen name="Gato" component={Gato}/>
                <Tab.Screen name="Pássaro" component={Passaro}/>
                <Tab.Screen name="Peixe" component={Peixe}/>
        </Tab.Navigator>
    )

    const navigation = useNavigation()

    return(
        <View style={styles.container}>
            <Text>Categoria</Text>
            <TextInput 
                label="Search here..." 
                left={<TextInput.Icon icon="magnify"/>}/>

        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        marginLeft: 20,
        marginRight: 20,
    },
})
import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";


export default props =>{
    return(
        <View style={{ flex:1 }}>
            <DrawerContentScrollView {...props}>
                <View style={styles.container}>
                    <Image source={require('../src/assets/img/dormindo.jpg')} style={styles.logo} />
                    <Text style={styles.titulo_logo}>Little Friends</Text>
                    <Text style={styles.subtitulo_logo}>sac@little-friends.com</Text>
                    <Text style={styles.telefone_logo}>+55 11 3737-3900</Text>
                </View>
                <DrawerItemList {...props}/>
            </DrawerContentScrollView>
            <TouchableOpacity style={styles.rodape_botao}>
                <Text>Logout</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: "center",
        alignItems:"center",
        backgroundColor: "#a0f1fcff",
        
    },

    titulo:{
        fontSize:20,
        
    },

    titulo_logo:{
        fontSize:35,
        fontWeight: "bold",
        color: "#09b1f3ff",
        
    },

    subtitulo_logo:{
        fontSize:20,
        color: "#1128f8ff",

    },

    logo:{
        width:150,
        height: 150,
        borderRadius:200,
        borderWidth: 2,
        padding:10,
        

    },

    telefone_logo:{
        fontSize: 20,
        color:"#3817f5ff",

    },

    rodape_botao:{
        backgroundColor: "#76d3f8ff",
        padding:20,
        borderRadius:10,
        margin:10,
        width:300,
        justifyContent: "center",
        alignItems:"center",
        color:"#1476f7ff",
        alignSelf: "center",

    },

    rodape_texto:{
        fontSize:20,

        

    },

})

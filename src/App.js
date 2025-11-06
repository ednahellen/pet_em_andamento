import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import StackNav from "./Navegacao/StackNav";
import Splash from "./components/Splash";
// import Details from "./components/Details";
// import Explorer from "./components/Explorer";
// import Home from "./components/Home";
// import Login from "./components/Login";
// import MenuPrincipal from "./components/MenuPrincipal";


// import Categorias from "./components/Categorias";
import Cadastrar from "./components/Cadastrar";
// import Splash from "./components/Splash";
// import StackNav from "./Navegacao/StackNav";
// import DrawerNav from "./Navegacao/DrawerNav";


export default props=>{
    return(
        <SafeAreaView style={styles.container}> 
            <NavigationContainer>
                {/* <StackNav /> */}
                {/* <Splash/> */}
                {/* <DrawerNav/> */}
                <Cadastrar/>
                {/* <Categorias/> */}
                {/* <Details/> */}
                {/* <Explorer/> */}
                {/* <Home/> */}
                {/* <Login/> */}
                {/* <Splash/> */}

                
            </NavigationContainer>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
    }
})


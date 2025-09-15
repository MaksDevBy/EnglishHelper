import {Tabs} from "expo-router";
import {Image} from "react-native";
import React from "react"

export default function RootLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown:false,
                tabBarStyle:{
                    height:90,
                    paddingTop:10,

                }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Dictionary",
                    tabBarIcon: () => (
                        <Image
                            source={require("../../assets/icons/book.jpg")}
                            style={{width: 32, height: 32, borderRadius: 10,}}
                        />
                    ),
                    tabBarLabelStyle: { fontSize:12 }
                }}
            />
            <Tabs.Screen name='enGames' options={{
                title: "Games",
                tabBarIcon: () => (
                    <Image
                        source={require("../../assets/icons/game.jpg")}
                        style={{width: 32, height: 32, borderRadius: 10,}}
                    />
                ),
                tabBarLabelStyle: {fontSize: 12}
            }}></Tabs.Screen>
            <Tabs.Screen name='rules' options={{
                title: "Rules",
                tabBarIcon: () => (
                    <Image
                        source={require("../../assets/icons/game.jpg")}
                        style={{width: 32, height: 32, borderRadius: 10,}}
                    />
                ),
                tabBarLabelStyle: {fontSize: 12}
            }}></Tabs.Screen>
        </Tabs>
    )
}
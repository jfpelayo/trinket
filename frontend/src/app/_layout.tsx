import { Stack } from "expo-router";
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import React from "react";
import { View, Image, StyleSheet, useWindowDimensions } from "react-native";

// Consistent wood/parchment header across screens.
const screenOptions = {
  headerStyle: { backgroundColor: "#4a2f14" },
  headerTintColor: "#f0e0c0",
  headerTitleStyle: { fontWeight: "600" as const },
  contentStyle: { backgroundColor: "#000" },
};

export default function RootLayout() {
  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="index" options={{ title: "Trinket", headerShown: false }} />
      <Stack.Screen name="board" options={{ title: "Quest Board" }} />
      <Stack.Screen name="upload" options={{ title: "Upload Document" }} />
      <Stack.Screen name="shop" options={{ title: "Shop" }} />
    </Stack>
  )

// import { useSafeAreaInsets } from "react-native-safe-area-context";
// i made background in layout so each screen that is made its own file should work with stack to have the same background
// added stack.screen titles for log in (index) and create account page
// export default function RootLayout() {
  const { width, height } = useWindowDimensions();
  // const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <Image
      source={require("../../assets/images/good-trinnket-background.png")}
      style={[StyleSheet.absoluteFill, {width, height}] }
      resizeMode="cover"
    />
      <Stack screenOptions={{ contentStyle: { backgroundColor: "transparent" }, headerTransparent: true, headerTintColor: "#fff", headerTitleStyle: { color: "white" } }}>
        {/* <Stack.Screen name= "index" options={{ title: 'Log In' }} />
        <Stack.Screen name= "createaccount" options={{ title: 'Create Account' }} /> */}
        <Stack.Screen name= "(tabs)" options={{ headerShown: false }} />
      </Stack>
      </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
})
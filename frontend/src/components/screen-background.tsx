import {View, Image,StyleSheet } from 'react-native';
import type { PropsWithChildren } from "react";
import React from 'react';
export default function Background({ children }: PropsWithChildren) {
    return (
    <View style={styles.container}>
        <Image
        source={require("../../assets/images/good-trinnket-background.png")}
              style={[StyleSheet.absoluteFill, {width: '100%', height: '100%'}] }
              resizeMode="cover"
            />
            {children}
    </View>

    );
 }

 const styles = StyleSheet.create({
    container: {
        flex: 1
    },
 }
    
 )

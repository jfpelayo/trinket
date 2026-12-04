import { Pressable, Image, Text, View, StyleSheet, useWindowDimensions } from "react-native";
import Background from "../components/screen-background";
import PhoneFrame from "@/components/phone-frame";
import { Link } from 'expo-router';
import React from "react";
// created a background component to wrap each screen's containers by adding it to the stack in layout
// creat account page needs to lead to homepage with tabs
// 11/20/2026 open the app, on index.tsx which can go to create account page or to testhomepage, then on creataccount which can go to testhomepage which has navigation bar at the bottom
// 11/20/2026 added shop and chat page to tabs navigation bar
export default function CreateAccount() {
    return (
        <PhoneFrame>
        <Background>
            <View style={styles.container}>
                
                <Image
                source={require("../../assets/images/createaccountactual.png")}
                style={styles.bigtrinketlogo}
                resizeMode="stretch"
                />
                <Image
                source={require("../../assets/images/Username-button.png")}
                style={styles.usernameButton}
                resizeMode="contain"
                />
                <Image
                source={require("../../assets/images/Email-Button.png")}
                style={styles.emailButton}
                resizeMode="contain"
                />
                <Image
                source={require("../../assets/images/Password-Button.png")}
                style={styles.PasswordButton}
                resizeMode="contain"
                />
            <Link href="/maintabs/home" asChild>
                <Pressable style={styles.signupbutton}>
                <Image
                source={require("../../assets/images/Sign-Up-Button.png")}
                style={styles.buttonImage}
                resizeMode="stretch"
                />
                </Pressable>
            </Link>
        </View>
        </Background>
        </PhoneFrame>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        //justifyContent: 'center',
    },
    usernameButton: {
        marginTop: 55,
        width: 255,
        height: 75,
    },
    emailButton: {
        marginTop: 10,
        // aspectRatio: 175/50,
        width: 255,
        height: 75,
    },
    PasswordButton: {
        marginTop: 10,
        width: 255,
        height: 75,
    },
    signupbutton: {
        width: 215,
        height: 85,
        // 
        marginTop: 15,

        alignItems: "center",
        justifyContent: "center",
    },
    buttonImage: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
    },
    text: {
        fontSize: 30,
        fontFamily: "PirataOne_400Regular",
        color: "black",
        zIndex: 1,
        textAlign: "center",
        // transform: [{ translateY: 100 }],
    },
    bigtrinketlogo: {
        // sized for the 500x900 phone frame, same proportions as the login page
        width: 400,
        height: 225,
        marginTop: 160
    }
});
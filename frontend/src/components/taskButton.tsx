import React from "react";
import { ImageBackground, Pressable, StyleSheet, Text } from "react-native";

 type Props = {
    label: string;
    done: boolean;
    onPress: () => void;
 }

const paper = require('@/assets/images/mappaper.png');

export default function TaskButton({ label, done, onPress }: Props) {
    return (
        <Pressable
            style={[styles.button, done && styles.buttonDone]}
            onPress={onPress}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: done }}>
            <ImageBackground
            source={paper}   
            // on web the image defaults to its full pixel size, so only its top-left
            // corner shows; this sizes it to the strip (cropped, not stretched)
            imageStyle={styles.paper}
            resizeMode="cover"
            style={styles.buttonImg}>
                <Text style={styles.check}>{done ? '☑' : '☐'}</Text>
                <Text style={[styles.buttonLabel, done && styles.buttonLabelDone]}>{label}</Text>
            </ImageBackground>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: '85%',
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    buttonDone: {
        opacity: 0.6
    },
    buttonImg: {
        overflow: 'hidden',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 6
    },
    paper: {
        width: '100%',
        height: '100%'
    },
    check: {
        color: '#3d2508',
        fontSize: 24,
        marginRight: 10
    },
    buttonLabel: {
        color: '#3d2508',
        fontSize: 16,
        flex: 1
    },
    buttonLabelDone: {
        textDecorationLine: 'line-through'
    },
 });
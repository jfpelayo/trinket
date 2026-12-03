import { PirataOne_400Regular, useFonts } from "@expo-google-fonts/pirata-one";
import { Image, ImageBackground } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Login PREVIEW only — Supabase sign-in is not connected yet.
// Credentials are never logged, sent, or passed to other routes.
export default function LoginScreen() {
  const [fontsLoaded, fontError] = useFonts({ PirataOne_400Regular });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Fall back to the system font while Pirata loads or if it fails.
  const fontFamily = fontsLoaded && !fontError ? "PirataOne_400Regular" : undefined;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ImageBackground
          source={require("@/assets/images/login-page.png")}
          contentFit="cover"
          style={styles.background}
        >
          <Image
            source={require("@/assets/images/welcome.png")}
            contentFit="contain"
            style={styles.welcome}
          />

          <View style={styles.form}>
            <Text style={[styles.previewBanner, { fontFamily }]}>
              Login preview — Supabase sign-in is not connected yet
            </Text>

            <ImageBackground
              source={require("@/assets/images/mappaper.png")}
              contentFit="fill"
              style={styles.field}
            >
              <Image
                source={require("@/assets/images/username.png")}
                contentFit="contain"
                style={styles.fieldIcon}
              />
              <View style={styles.fieldTextWrap}>
                <Text style={[styles.fieldLabel, { fontFamily }]}>Username</Text>
                <TextInput
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Username"
                  placeholderTextColor="#40300f"
                  autoCapitalize="none"
                  autoCorrect={false}
                  accessibilityLabel="Username"
                  style={[styles.input, { fontFamily }]}
                />
              </View>
            </ImageBackground>

            <ImageBackground
              source={require("@/assets/images/mappaper.png")}
              contentFit="fill"
              style={styles.field}
            >
              <Image
                source={require("@/assets/images/password.png")}
                contentFit="contain"
                style={styles.fieldIcon}
              />
              <View style={styles.fieldTextWrap}>
                <Text style={[styles.fieldLabel, { fontFamily }]}>Password</Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  placeholderTextColor="#40300f"
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  accessibilityLabel="Password"
                  style={[styles.input, { fontFamily }]}
                />
              </View>
            </ImageBackground>

            <Pressable
              disabled
              accessibilityRole="button"
              accessibilityLabel="Log in (disabled in preview)"
              accessibilityState={{ disabled: true }}
              style={styles.disabledButtonWrap}
            >
              <ImageBackground
                source={require("@/assets/images/woodtexture1.png")}
                contentFit="fill"
                style={styles.woodButton}
              >
                <Text style={[styles.woodButtonText, { fontFamily }]}>
                  Log in
                </Text>
              </ImageBackground>
            </Pressable>
            <Text style={[styles.disabledNote, { fontFamily }]}>
              Sign-in is disabled until accounts are connected.
            </Text>

            <View style={styles.signupRow}>
              <Text style={[styles.signupText, { fontFamily }]}>
                Don&apos;t have an account?{" "}
              </Text>
              <Text
                accessibilityLabel="Sign up (disabled in preview)"
                style={[styles.signupLinkDisabled, { fontFamily }]}
              >
                Sign Up
              </Text>
              <Text style={[styles.signupText, { fontFamily }]}> Now!</Text>
            </View>

            <Pressable
              onPress={() => router.push("/board")}
              accessibilityRole="button"
              accessibilityLabel="Preview app without signing in"
              style={styles.previewLinkWrap}
            >
              {({ pressed }) => (
                <Text
                  style={[
                    styles.previewLink,
                    { fontFamily },
                    pressed && styles.previewLinkPressed,
                  ]}
                >
                  Preview app (no sign-in) →
                </Text>
              )}
            </Pressable>
          </View>
        </ImageBackground>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  background: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});

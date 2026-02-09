import { Stack, useRouter } from "expo-router";
import { Pressable, View, Text, Platform } from "react-native";
import { Image } from "expo-image";
import { ThemeProvider, ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../constants/colors";

function LayoutContent() {
  const router = useRouter();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const safeTheme = theme ?? "light";

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors[safeTheme].background,
          borderBottomWidth: 1,
          borderBottomColor: colors[safeTheme].border,
        },
        headerTintColor: colors[safeTheme].primary,
        headerTitle: "",
        animation: "fade",

        // LOGO IZQUIERDA
        headerLeft: () => (
          <Pressable
            onPress={() => router.replace("/")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginLeft: Platform.OS === "ios" ? 0 : 15,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: colors[safeTheme].surface,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../assets/logo.png")}
                style={{ width: 24, height: 24 }}
              />
            </View>

            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: colors[safeTheme].text,
              }}
            >
              Global Talent AI
            </Text>
          </Pressable>
        ),

        // DARK / LIGHT DERECHA
        headerRight: () => (
          <Pressable onPress={toggleTheme} style={{ marginRight: 15 }}>
            <Ionicons
              name={safeTheme === "light" ? "moon" : "sunny"}
              size={22}
              color={colors[safeTheme].primary}
            />
          </Pressable>
        ),
      }}
    />
  );
}

export default function Layout() {
  return (
    <ThemeProvider>
      <LayoutContent />
    </ThemeProvider>
  );
}



//#3b71f3
//Stack is used to create stack-based navigation (screens placed on top of each other, like pages in a book).
//It lets you move between screens such as Home → About → Details.

//EXPORT FUNTION 
// What it means:
// This defines a function named Layout.
// export default makes this function available to other files.
// How it’s used:
// In Expo Router, a Layout component controls how screens are structured and styled.
// This layout wraps multiple screens and applies shared settings (like the header style).

//Everything inside return is what will be rendered on the screen.

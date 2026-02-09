import { LinearGradient } from "expo-linear-gradient";
import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ThemeContext } from "../context/ThemeContext";
import { colors } from "../constants/colors";

export default function Screen({ children }) {
  const { theme } = useContext(ThemeContext);
  const palette = colors[theme];

  return (
    <LinearGradient
      colors={
        theme === "dark"
          ? ["#020617", "#0f172a"]
          : ["#F8FAFC", "#EFF6FF"]
      }
      style={{ flex: 1 }}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>{children}</View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    alignItems: "center",
  },
  content: {
    width: "100%",
    maxWidth: 900, // 🔹 web non étiré
    paddingHorizontal: 20,
    flex: 1,
  },
});

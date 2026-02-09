import { Pressable, Text, Animated } from "react-native";
import { useRef } from "react";
import { useFonts } from "expo-font";

export default function AppButton({ title, onPress, disabled, variant = "primary" }) {
  const isPrimary = variant === "primary";
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const [loaded] = useFonts({
    "TikTok": require("../assets/fonts/TikTok.ttf"),
  });

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 50,
      useNativeDriver: true,
    }).start();
  };

  if (!loaded) return null;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={({ pressed }) => ({
          paddingVertical: 16,
          paddingHorizontal: 32,
          backgroundColor: disabled
            ? "#CBD5E1"
            : isPrimary
            ? "#3B82F6"
            : "#FFFFFF",
          borderRadius: 12,
          borderWidth: isPrimary ? 0 : 2,
          borderColor: isPrimary ? "transparent" : "#3B82F6",
          alignItems: "center",
          minWidth: 160,
          shadowColor: isPrimary ? "#3B82F6" : "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isPrimary ? 0.3 : 0.1,
          shadowRadius: 8,
          elevation: 5,
          opacity: pressed ? 0.9 : 1,
        })}
      >
        <Text
          style={{
            color: isPrimary ? "#FFFFFF" : "#3B82F6",
            textAlign: "center",
            fontSize: 16,
            fontWeight: "600",
            fontFamily: "TikTok",
            letterSpacing: 0.5,
          }}
        >
          {title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

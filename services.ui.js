import { TouchableOpacity, View, Animated, Dimensions } from "react-native";
import { useRef, useContext } from "react";
import { LinearGradient } from "expo-linear-gradient";
import AppText from "../../components/AppText";
import { ThemeContext } from "../../context/ThemeContext";
import { colors } from "../../constants/colors";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.9, 360);

export function ServiceItem({ service, onPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const { theme } = useContext(ThemeContext);
  const palette = colors[theme];

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <LinearGradient
          colors={palette.cardGradient}
          style={{
            width: CARD_WIDTH,
            padding: 18,
            borderRadius: 18,
            marginBottom: 18,
          }}
        >
          <AppText style={{ fontSize: 18, color: "#fff" }}>
            {service.title}
          </AppText>

          <AppText
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            {service.details?.slice(0, 90)}...
          </AppText>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Title component
import { Text } from "react-native";
import { useFonts } from "expo-font";

export default function Title({ children, style }) {
  const [loaded] = useFonts({
    'Inter-Bold': require("../assets/fonts/TikTok.ttf"),
  });

  if (!loaded) return null;
  
  return (
    <Text style={[{
      fontSize: 42,
      fontFamily: "Inter-Bold",
      fontWeight: "800",
      textAlign: "center",
      color: '#0F172A',  // Azul oscuro casi negro
      marginBottom: 16,
      letterSpacing: -0.5,
    }, style]}>
      {children}
    </Text>
  );
}
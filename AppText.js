import { Text } from 'react-native';
import {useFonts} from "expo-font";


export default function AppText({ children,style }) {
  const [loaded] = useFonts({          // useFonts returns a boolean
    TikTok: require("../assets/fonts/TikTok.ttf")
});

if (!loaded)return null;              // if the font is not loaded, return null
  return (
  <Text style={[{ fontSize: 18,
                  lineHeight:28,
                  color:"#64748B",
                  marginBottom: 12,
                  textAlign: "center",
                  fontWeight: "bold",
                  fontFamily: "TikTok",
                  letterSpacing:0.3, 
                  ...style }]}
                  >{children}
  </Text>
  );
}




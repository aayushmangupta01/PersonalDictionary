import {
  StyleSheet,
  ViewStyle,
  useColorScheme,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import { colors, spacing } from "../../theme";

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function Screen({
  children,
  style,
}: ScreenProps) {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? colors.dark : colors.light;

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />

      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: theme.background },
          style,
        ]}
      >
        {children}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
});
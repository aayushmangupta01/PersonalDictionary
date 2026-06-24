import { ActivityIndicator, StyleSheet, View } from "react-native";

import { theme, spacing } from "../../theme";

export default function AppLoader() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
});
import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

interface AppCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function AppCard({
  children,
  style,
}: AppCardProps) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.light.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.card,
  },
});
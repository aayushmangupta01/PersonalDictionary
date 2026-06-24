import React from "react";
import {
  Text,
  TextProps,
  StyleSheet,
  useColorScheme,
} from "react-native";

import { colors, typography } from "../../theme";

type Variant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "body"
  | "bodySmall"
  | "caption";

interface AppTextProps extends TextProps {
  variant?: Variant;
}

export default function AppText({
  children,
  variant = "body",
  style,
  ...props
}: AppTextProps) {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? colors.dark : colors.light;

  return (
    <Text
      {...props}
      style={[
        styles.text,
        {
          color: theme.text,
          fontSize: typography[variant],
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: "System", // We'll switch to Inter after loading fonts
  },
});
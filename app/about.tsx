import { StyleSheet } from "react-native";

import AppText from "../src/components/ui/AppText";
import Screen from "../src/components/ui/Screen";

export default function About() {
  return (
    <Screen>
      <AppText variant="h1" style={styles.title}>
        Personal Dictionary
      </AppText>

      <AppText style={styles.version}>Version 1.0.0</AppText>

      <AppText style={styles.description}>
        Learn one new English word every day and build your own personal
        dictionary.
      </AppText>

      <AppText style={styles.heading}>Developed by</AppText>

      <AppText style={styles.name}>AMG STUDIOS</AppText>

      <AppText style={styles.footer}>© 2026 Personal Dictionary</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 8,
  },

  version: {
    color: "#777",
    marginBottom: 24,
  },

  description: {
    lineHeight: 24,
    marginBottom: 32,
  },

  heading: {
    fontWeight: "600",
    marginBottom: 6,
  },

  name: {
    marginBottom: 32,
  },

  footer: {
    color: "#999",
    marginTop: "auto",
  },
});

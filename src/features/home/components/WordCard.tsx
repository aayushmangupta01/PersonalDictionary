import { StyleSheet, View } from "react-native";

import AppCard from "../../../components/ui/AppCard";
import AppText from "../../../components/ui/AppText";
import { theme, spacing } from "../../../theme";

export default function WordCard() {
  return (
    <AppCard>
      <AppText variant="caption">WORD OF THE DAY</AppText>

      <View style={styles.header}>
        <AppText variant="h1">Eloquent</AppText>

        <AppText style={styles.phonetic}>
          /ˈɛləkwənt/
        </AppText>
      </View>

      <AppText style={styles.meaning}>
        Able to express thoughts clearly and effectively.
      </AppText>

      <View style={styles.exampleBox}>
        <AppText variant="caption">EXAMPLE</AppText>

        <AppText>
          She gave an eloquent speech that inspired everyone.
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.md,
  },

  phonetic: {
    color: theme.textSecondary,
    marginTop: spacing.xs,
  },

  meaning: {
    marginTop: spacing.lg,
  },

  exampleBox: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
});
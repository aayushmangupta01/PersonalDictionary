import { StyleSheet, View } from "react-native";

import AppCard from "../../../components/ui/AppCard";
import AppText from "../../../components/ui/AppText";
import { spacing } from "../../../theme";

type Props = {
  title: string;
  description: string;
};

export default function EmptyState({
  title,
  description,
}: Props) {
  return (
    <AppCard>
      <View style={styles.container}>
        <AppText variant="h2">{title}</AppText>

        <AppText style={styles.description}>
          {description}
        </AppText>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },

  description: {
    marginTop: spacing.sm,
    textAlign: "center",
  },
});
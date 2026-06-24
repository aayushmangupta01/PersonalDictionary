import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import AppCard from "../../../components/ui/AppCard";
import AppText from "../../../components/ui/AppText";
import { spacing, theme } from "../../../theme";

interface WordResultCardProps {
  word: string;
  phonetic: string;
  meaning: string;
  partOfSpeech: string;
  example: string;

  onSave: () => void;
  onFavourite: () => void;

  isSaved: boolean;
  isFavourite: boolean;
}

export default function WordResultCard({
  word,
  phonetic,
  meaning,
  partOfSpeech,
  example,
  onSave,
  onFavourite,
  isSaved,
  isFavourite,
}: WordResultCardProps) {
  return (
    <AppCard>
      <AppText variant="h1">{word}</AppText>

      {!!phonetic && <AppText style={styles.phonetic}>{phonetic}</AppText>}

      <AppText style={styles.heading}>Meaning</AppText>

      <AppText>{meaning}</AppText>

      <AppText style={styles.heading}>Part of Speech</AppText>

      <AppText>{partOfSpeech}</AppText>

      <AppText style={styles.heading}>Example</AppText>

      <AppText>{example}</AppText>

      <View style={styles.actions}>
        <Pressable onPress={onFavourite}>
          <Ionicons
            name={isFavourite ? "heart" : "heart-outline"}
            size={28}
            color={isFavourite ? "#E53935" : "#888"}
          />
        </Pressable>

        <Pressable onPress={onSave}>
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={28}
            color={isSaved ? "#E53935" : "#888"}
          />
        </Pressable>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  phonetic: {
    color: theme.textSecondary,
    marginTop: spacing.xs,
  },

  heading: {
    marginTop: spacing.lg,
    fontWeight: "600",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    marginTop: spacing.xl,
  },
});

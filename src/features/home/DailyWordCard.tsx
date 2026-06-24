import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

import AppCard from "../../components/ui/AppCard";
import AppText from "../../components/ui/AppText";
import { spacing, theme } from "../../theme";
import { Word } from "../../types/word";

type Props = {
  item: Word;
  onToggleSave: (word: Word) => void | Promise<void>;
  onToggleFavourite: (word: Word) => void | Promise<void>;
};

export default function DailyWordCard({
  item,
  onToggleSave,
  onToggleFavourite,
}: Props) {
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/word/[id]",
          params: {
            id: item.id,
            source: item.source,
          },
        })
      }
    >
      <AppCard>
        <AppText variant="h1">{item.word}</AppText>

        {"phonetic" in item && (item as any).phonetic ? (
          <AppText style={styles.phonetic}>{(item as any).phonetic}</AppText>
        ) : null}

        {item.source === "personal" && (
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>Personal</AppText>
          </View>
        )}

        <AppText style={styles.heading}>Meaning</AppText>

        <AppText>{item.meaning}</AppText>

        {"partOfSpeech" in item && (item as any).partOfSpeech ? (
          <>
            <AppText style={styles.heading}>Part of Speech</AppText>

            <AppText>{(item as any).partOfSpeech}</AppText>
          </>
        ) : null}

        <AppText style={styles.heading}>Example</AppText>

        <AppText>{item.example}</AppText>

        {item.notes ? (
          <>
            <AppText style={styles.heading}>Notes</AppText>
            <AppText>{item.notes}</AppText>
          </>
        ) : null}

        <View style={styles.actions}>
          <Pressable onPress={() => onToggleFavourite(item)}>
            <Ionicons
              name={item.isFavourite ? "heart" : "heart-outline"}
              size={28}
              color={item.isFavourite ? "#E53935" : "#888"}
            />
          </Pressable>

          <Pressable onPress={() => onToggleSave(item)}>
            <Ionicons
              name={item.isSaved ? "bookmark" : "bookmark-outline"}
              size={28}
              color={item.isSaved ? "#E53935" : "#888"}
            />
          </Pressable>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  phonetic: {
    color: theme.textSecondary,
    marginTop: spacing.xs,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E53935",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: spacing.sm,
  },

  badgeText: {
    color: "white",
    fontSize: 12,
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

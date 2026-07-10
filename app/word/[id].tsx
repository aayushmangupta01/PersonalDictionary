import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import AppText from "../../src/components/ui/AppText";
import Screen from "../../src/components/ui/Screen";

import { getPersonalWordById } from "../../src/services/firestore/getPersonalWordById";
import { getWordById } from "../../src/services/firestore/getWordById";

export default function WordDetail() {
  const { id, source } = useLocalSearchParams();

  const [word, setWord] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadWord() {
      try {
        setError(false);
        setWord(null);

        const data =
          source === "daily"
            ? await getWordById(id as string)
            : await getPersonalWordById(id as string);

        if (!data) {
          setError(true);
        } else {
          setWord(data);
        }
      } catch {
        setError(true);
      }
    }

    loadWord();
  }, [id, source]);

  if (error) {
    return (
      <Screen>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
        <AppText style={styles.error}>Word not found.</AppText>
      </Screen>
    );
  }

  if (!word) {
    return (
      <Screen>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
        <AppText>Loading...</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
      </View>

      <AppText variant="h1">{word.word}</AppText>

      {word.phonetic ? (
        <AppText style={styles.phonetic}>{word.phonetic}</AppText>
      ) : null}

      <AppText style={styles.label}>Meaning</AppText>
      <AppText>{word.meaning}</AppText>

      {word.partOfSpeech ? (
        <>
          <AppText style={styles.label}>Part of Speech</AppText>
          <AppText>{word.partOfSpeech}</AppText>
        </>
      ) : null}

      <AppText style={styles.label}>Example</AppText>
      <AppText style={styles.example}>"{word.example}"</AppText>

      {word.notes ? (
        <>
          <AppText style={styles.label}>Notes</AppText>
          <AppText>📝 {word.notes}</AppText>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 16,
  },

  backButton: {
    padding: 4,
    alignSelf: "flex-start",
  },

  phonetic: {
    color: "#5C5E58",
    marginTop: 4,
    marginBottom: 20,
  },

  label: {
    marginTop: 20,
    fontWeight: "600",
  },

  example: {
    fontStyle: "italic",
  },

  error: {
    marginTop: 20,
    color: "#E53935",
  },
});

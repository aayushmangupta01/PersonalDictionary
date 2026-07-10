import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, TextInput, View } from "react-native";

import AppText from "../../src/components/ui/AppText";
import Screen from "../../src/components/ui/Screen";
import DailyWordCard from "../../src/features/home/DailyWordCard";

import {
  listenDictionary,
  removeWord,
  toggleFavourite,
} from "../../src/services/firestore/dictionary";

import { router } from "expo-router";
import { auth } from "../../src/services/firebase/firebase";
import { Word } from "../../src/types/word";

export default function Personal() {
  const isGuest = !auth.currentUser;

  const [words, setWords] = useState<Word[]>([]);
  const [selectedTab, setSelectedTab] = useState<"saved" | "favourites">(
    "saved",
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isGuest) return;
    const unsubscribe = listenDictionary(setWords);
    return unsubscribe;
  }, [isGuest]);

  if (isGuest) {
    return (
      <Screen>
        <AppText variant="h2" style={styles.title}>
          My Dictionary
        </AppText>
        <AppText style={{ marginTop: 12, color: "#5C5E58" }}>
          Sign in to save words and build your personal dictionary.
        </AppText>
      </Screen>
    );
  }

  const filteredWords = useMemo(() => {
    return words
      .filter((word) =>
        selectedTab === "saved" ? word.isSaved : word.isFavourite,
      )
      .filter(
        (word) =>
          word.word.toLowerCase().includes(search.toLowerCase()) ||
          word.meaning.toLowerCase().includes(search.toLowerCase()),
      );
  }, [words, selectedTab, search]);

  return (
    <Screen>
      <AppText variant="h2" style={styles.title}>
        My Dictionary
      </AppText>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, selectedTab === "saved" && styles.activeTab]}
          onPress={() => setSelectedTab("saved")}
        >
          <AppText>Saved</AppText>
        </Pressable>

        <Pressable
          style={[styles.tab, selectedTab === "favourites" && styles.activeTab]}
          onPress={() => setSelectedTab("favourites")}
        >
          <AppText>Favourites</AppText>
        </Pressable>
      </View>

      <TextInput
        placeholder="Search your dictionary..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <FlatList
        data={filteredWords}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={<AppText>No words found.</AppText>}
        renderItem={({ item }) => (
          <Pressable
            onLongPress={() =>
              item.source === "personal" &&
              router.push({ pathname: "/edit-word", params: { id: item.id } })
            }
          >
            <DailyWordCard
              item={item}
              onToggleSave={async (word) => {
                await removeWord(word.id);
              }}
              onToggleFavourite={async (word) => {
                await toggleFavourite({
                  ...word,
                  isFavourite: !word.isFavourite,
                });
              }}
            />
          </Pressable>
        )}
      />

      <Pressable style={styles.fab} onPress={() => router.push("/add-word")}>
        <Ionicons name="add" size={32} color="white" />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: 20 },
  tabs: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#eee",
    borderRadius: 12,
    overflow: "hidden",
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12 },
  activeTab: { backgroundColor: "#E53935" },
  search: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 20,
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E53935",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});

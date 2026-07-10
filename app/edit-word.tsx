import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, TextInput } from "react-native";

import AppText from "../src/components/ui/AppText";
import Screen from "../src/components/ui/Screen";

import { getPersonalWordById } from "../src/services/firestore/getPersonalWordById";
import { updatePersonalWord } from "../src/services/firestore/updatePersonalWord";

export default function EditWord() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWord() {
      if (!id) return;

      const data = await getPersonalWordById(id);

      if (data) {
        setWord(data.word ?? "");
        setMeaning(data.meaning ?? "");
        setExample(data.example ?? "");
        setNotes(data.notes ?? "");
      }

      setLoading(false);
    }

    loadWord();
  }, [id]);

  async function handleSave() {
    if (!word.trim() || !meaning.trim()) {
      Alert.alert("Word and Meaning are required.");
      return;
    }

    await updatePersonalWord(id, { word, meaning, example, notes });

    router.back();
  }

  if (loading) {
    return (
      <Screen>
        <AppText>Loading...</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppText variant="h2" style={styles.title}>
        Edit Word
      </AppText>

      <TextInput
        style={styles.input}
        placeholder="Word"
        value={word}
        onChangeText={setWord}
      />

      <TextInput
        style={styles.input}
        placeholder="Meaning"
        value={meaning}
        onChangeText={setMeaning}
      />

      <TextInput
        style={styles.input}
        placeholder="Example"
        value={example}
        onChangeText={setExample}
      />

      <TextInput
        style={[styles.input, styles.notes]}
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <AppText style={styles.button} onPress={handleSave}>
        Save Changes
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  notes: {
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#E53935",
    color: "white",
    padding: 16,
    textAlign: "center",
    borderRadius: 12,
    overflow: "hidden",
  },
});

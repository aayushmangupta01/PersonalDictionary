import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

import AppText from "../../src/components/ui/AppText";
import Screen from "../../src/components/ui/Screen";

import { getPersonalWordById } from "../../src/services/firestore/getPersonalWordById";
import { getWordById } from "../../src/services/firestore/getWordById";

export default function WordDetail() {
  const { id, source } = useLocalSearchParams();

  const [word, setWord] = useState<any>(null);

  useEffect(() => {
    async function loadWord() {
      if (source === "daily") {
        const data = await getWordById(id as string);
        setWord(data);
      } else {
        const data = await getPersonalWordById(id as string);
        setWord(data);
      }
    }

    loadWord();
  }, []);

  if (!word) {
    return (
      <Screen>
        <AppText>Loading...</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppText variant="h1">{word.word}</AppText>

      <AppText style={{ marginTop: 20 }}>{word.meaning}</AppText>

      <AppText
        style={{
          marginTop: 20,
          fontStyle: "italic",
        }}
      >
        "{word.example}"
      </AppText>

      {word.notes ? (
        <AppText style={{ marginTop: 20 }}>📝 {word.notes}</AppText>
      ) : null}
    </Screen>
  );
}

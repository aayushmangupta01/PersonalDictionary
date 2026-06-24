import { useEffect, useState } from "react";

import AppLoader from "../../src/components/ui/AppLoader";
import Screen from "../../src/components/ui/Screen";

import EmptyState from "../../src/features/dictionary/components/EmptyState";
import NoInternet from "../../src/features/dictionary/components/NoInternet";
import SearchBar from "../../src/features/dictionary/components/SearchBar";
import WordResultCard from "../../src/features/dictionary/components/WordResultCard";

import useDebounce from "../../src/hooks/useDebounce";
import { searchWord } from "../../src/services/api/dictionary";
import {
  removeWord,
  saveWord,
  toggleFavourite,
} from "../../src/services/firestore/dictionary";
import { getSavedWord } from "../../src/services/firestore/getSavedWord";
import { Word } from "../../src/types/word";

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "not-found" | "offline"
  >("idle");

  const [isSaved, setIsSaved] = useState(false);
  const [isFavourite, setIsFavourite] = useState(false);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    async function loadWord() {
      if (!debouncedQuery.trim()) {
        setResult(null);
        setStatus("idle");
        setIsSaved(false);
        setIsFavourite(false);
        return;
      }

      setLoading(true);

      const response = await searchWord(debouncedQuery);

      if (response.success && response.data.length > 0) {
        const apiWord = response.data[0];

        setResult(apiWord);
        setStatus("success");

        const savedWord = await getSavedWord(apiWord.word.toLowerCase());

        if (savedWord) {
          setIsSaved(savedWord.isSaved);
          setIsFavourite(savedWord.isFavourite);
        } else {
          setIsSaved(false);
          setIsFavourite(false);
        }
      } else {
        setResult(null);

        if (response.type === "NOT_FOUND") {
          setStatus("not-found");
        } else {
          setStatus("offline");
        }
      }

      setLoading(false);
    }

    loadWord();
  }, [debouncedQuery]);

  function buildWord(): Word | null {
    if (!result) return null;

    return {
      id: result.word.toLowerCase(),

      word: result.word,

      meaning: result.meanings?.[0]?.definitions?.[0]?.definition || "",

      example:
        result.meanings?.[0]?.definitions?.[0]?.example ??
        "No example available.",

      isSaved: true,
      isFavourite,

      source: "daily",
    };
  }

  async function handleSave() {
    const word = buildWord();

    if (!word) return;

    if (isSaved) {
      await removeWord(word.id);

      setIsSaved(false);

      if (isFavourite) {
        setIsFavourite(false);
      }

      return;
    }

    await saveWord(word);

    setIsSaved(true);
  }

  async function handleFavourite() {
    const word = buildWord();

    if (!word) return;

    word.isFavourite = !isFavourite;

    await toggleFavourite(word);

    setIsFavourite(!isFavourite);
    setIsSaved(true);
  }

  return (
    <Screen>
      <SearchBar value={query} onChangeText={setQuery} />

      {loading && <AppLoader />}

      {!loading && status === "idle" && (
        <EmptyState
          title="Search a Word"
          description="Type any English word to get its meaning."
        />
      )}

      {!loading && status === "not-found" && (
        <EmptyState
          title="Word Not Found"
          description="Try another spelling."
        />
      )}

      {!loading && status === "offline" && <NoInternet />}

      {!loading && status === "success" && result && (
        <WordResultCard
          word={result.word}
          phonetic={result.phonetic || ""}
          meaning={result.meanings?.[0]?.definitions?.[0]?.definition || ""}
          partOfSpeech={result.meanings?.[0]?.partOfSpeech || ""}
          example={
            result.meanings?.[0]?.definitions?.[0]?.example ??
            "No example available."
          }
          onSave={handleSave}
          onFavourite={handleFavourite}
          isSaved={isSaved}
          isFavourite={isFavourite}
        />
      )}
    </Screen>
  );
}

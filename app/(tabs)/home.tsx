import { useEffect, useState } from "react";

import AppLoader from "../../src/components/ui/AppLoader";
import Screen from "../../src/components/ui/Screen";

import DailyWordCard from "../../src/features/home/DailyWordCard";

import {
  removeWord,
  saveWord,
  toggleFavourite,
} from "../../src/services/firestore/dictionary";

import { getDailyWord } from "../../src/services/firestore/getDailyWord";

import { Word } from "../../src/types/word";

export default function HomeScreen() {
  const [word, setWord] = useState<Word | null>(null);

  useEffect(() => {
    async function loadWord() {
      try {
        const dailyWord = await getDailyWord();

        if (dailyWord) {
          setWord(dailyWord);
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadWord();
  }, []);

  if (!word) {
    return (
      <Screen>
        <AppLoader />
      </Screen>
    );
  }

  return (
    <Screen>
      <DailyWordCard
        item={word}
        onToggleSave={async (currentWord) => {
          if (currentWord.isSaved) {
            setWord({
              ...currentWord,
              isSaved: false,
              isFavourite: false,
            });

            await removeWord(currentWord.id);
          } else {
            const updatedWord = {
              ...currentWord,
              isSaved: true,
            };

            setWord(updatedWord);

            await saveWord(updatedWord);
          }
        }}
        onToggleFavourite={async (currentWord) => {
          const updatedWord = {
            ...currentWord,
            isFavourite: !currentWord.isFavourite,
            isSaved: true,
          };

          setWord(updatedWord);

          await toggleFavourite(updatedWord);
        }}
      />
    </Screen>
  );
}

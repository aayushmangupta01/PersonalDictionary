import { doc, getDoc } from "firebase/firestore";

import { Word } from "../../types/word";
import { auth, db } from "../firebase/firebase";

export async function getDailyWord(): Promise<Word | null> {
  const dailyDoc = await getDoc(doc(db, "todayWord", "current"));
  const dailyData = dailyDoc.data();

  if (!dailyData) {
    return null;
  }

  const wordId = dailyData.wordId;

  if (!dailyDoc.exists()) {
    return null;
  }

  let isSaved = false;
  let isFavourite = false;

  const user = auth.currentUser;

  if (user) {
    const dictionaryDoc = await getDoc(
      doc(db, "users", user.uid, "dictionary", wordId),
    );

    if (dictionaryDoc.exists()) {
      const data = dictionaryDoc.data();

      isSaved = data.isSaved ?? false;
      isFavourite = data.isFavourite ?? false;
    }
  }

  return {
    id: wordId,

    ...(dailyDoc.data() as Omit<Word, "id">),

    source: "daily",

    phonetic: dailyDoc.data().phonetic ?? "",
    partOfSpeech: dailyDoc.data().partOfSpeech ?? "",

    isSaved,
    isFavourite,
  };
}

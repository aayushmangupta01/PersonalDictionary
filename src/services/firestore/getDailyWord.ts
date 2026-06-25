import { doc, getDoc } from "firebase/firestore";

import { Word } from "../../types/word";
import { auth, db } from "../firebase/firebase";

export async function getDailyWord(): Promise<Word | null> {
  const dailyDoc = await getDoc(doc(db, "todayWord", "current"));

  if (!dailyDoc.exists()) {
    return null;
  }

  let isSaved = false;
  let isFavourite = false;

  const user = auth.currentUser;

  if (user) {
    const dictionaryDoc = await getDoc(
      doc(db, "users", user.uid, "dictionary", dailyDoc.id),
    );

    if (dictionaryDoc.exists()) {
      const data = dictionaryDoc.data();

      isSaved = data.isSaved ?? false;
      isFavourite = data.isFavourite ?? false;
    }
  }

  return {
    id: dailyDoc.id,

    ...(dailyDoc.data() as Omit<Word, "id">),

    source: "daily",

    phonetic: dailyDoc.data().phonetic ?? "",
    partOfSpeech: dailyDoc.data().partOfSpeech ?? "",

    isSaved,
    isFavourite,
  };
}

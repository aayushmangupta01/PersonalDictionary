import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { Word } from "../../types/word";
import { auth, db } from "../firebase/firebase";

const dictionaryRef = () => {
  if (!auth.currentUser) throw new Error("User not authenticated");
  return collection(db, "users", auth.currentUser.uid, "dictionary");
};

export async function saveWord(word: Word) {
  if (!auth.currentUser) return;

  await setDoc(
    doc(dictionaryRef(), word.id),
    {
      word: word.word,
      meaning: word.meaning,
      example: word.example,
      phonetic: word.phonetic ?? "",
      partOfSpeech: word.partOfSpeech ?? "",
      isSaved: true,
      isFavourite: word.isFavourite,
      source: word.source,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function removeWord(id: string) {
  if (!auth.currentUser) return;

  await deleteDoc(doc(dictionaryRef(), id));
}

export async function toggleFavourite(word: Word) {
  if (!auth.currentUser) return;

  await setDoc(
    doc(dictionaryRef(), word.id),
    {
      word: word.word,
      meaning: word.meaning,
      example: word.example,
      phonetic: word.phonetic ?? "",
      partOfSpeech: word.partOfSpeech ?? "",
      isSaved: true,
      isFavourite: word.isFavourite,
      source: word.source,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export function listenDictionary(callback: (words: Word[]) => void) {
  if (!auth.currentUser) return () => {};

  return onSnapshot(dictionaryRef(), (snapshot) => {
    const words: Word[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Word, "id">),
    }));

    callback(words);
  });
}

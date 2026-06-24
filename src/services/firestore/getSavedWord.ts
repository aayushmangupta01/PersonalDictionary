import { doc, getDoc } from "firebase/firestore";

import { Word } from "../../types/word";
import { auth, db } from "../firebase/firebase";

export async function getSavedWord(id: string): Promise<Word | null> {
  if (!auth.currentUser) return null;

  const snapshot = await getDoc(
    doc(db, "users", auth.currentUser.uid, "dictionary", id),
  );

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<Word, "id">),
  };
}

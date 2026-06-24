import { collection, getDocs } from "firebase/firestore";

import { Word } from "../../types/word";
import { auth, db } from "../firebase/firebase";

export async function getSavedWords(): Promise<Word[]> {
  const user = auth.currentUser;

  if (!user) return [];

  const snapshot = await getDocs(
    collection(db, "users", user.uid, "savedWords"),
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Word, "id">),
  }));
}

import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase/firebase";

export async function getWordById(id: string) {
  const snapshot = await getDoc(doc(db, "dailyWords", id));

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

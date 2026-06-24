import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/firebase";

export async function getPersonalWordById(id: string) {
  const user = auth.currentUser;

  if (!user) return null;

  const snapshot = await getDoc(doc(db, "users", user.uid, "dictionary", id));

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

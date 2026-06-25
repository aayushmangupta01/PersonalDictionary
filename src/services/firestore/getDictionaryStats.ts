import { collection, getDocs } from "firebase/firestore";

import { auth, db } from "../firebase/firebase";

export async function getDictionaryStats() {
  const user = auth.currentUser;

  if (!user) {
    return {
      saved: 0,
      favourites: 0,
    };
  }

  const snapshot = await getDocs(
    collection(db, "users", user.uid, "dictionary"),
  );

  const words = snapshot.docs.map((doc) => doc.data());

  return {
    saved: words.filter((w) => w.isSaved).length,
    favourites: words.filter((w) => w.isFavourite).length,
  };
}

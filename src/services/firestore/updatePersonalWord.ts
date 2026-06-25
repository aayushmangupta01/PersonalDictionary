// import { doc, serverTimestamp, updateDoc } from "firebase/firestore";

// import { auth, db } from "../firebase/firebase";

// export async function updatePersonalWord(
//   id: string,
//   data: {
//     word: string;
//     meaning: string;
//     example: string;
//     notes: string;
//   },
// ) {
//   const user = auth.currentUser;

//   if (!user) return;

//   await updateDoc(doc(db, "users", user.uid, "dictionary", id), {
//     ...data,
//     updatedAt: serverTimestamp(),
//   });
// }

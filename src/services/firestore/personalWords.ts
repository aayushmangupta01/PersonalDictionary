// import { addDoc, collection, serverTimestamp } from "firebase/firestore";

// import { auth, db } from "../firebase/firebase";

// export async function savePersonalWord(data: {
//   word: string;
//   meaning: string;
//   partOfSpeech: string;
//   example: string;
//   notes: string;
// }) {
//   const user = auth.currentUser;

//   if (!user) return;

//   await addDoc(collection(db, "users", user.uid, "dictionary"), {
//     word: data.word,
//     meaning: data.meaning,
//     partOfSpeech: data.partOfSpeech,
//     example: data.example,
//     notes: data.notes,

//     isSaved: true,
//     isFavourite: false,

//     source: "personal",

//     createdAt: serverTimestamp(),
//     updatedAt: serverTimestamp(),
//   });
// }

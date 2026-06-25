// import { router } from "expo-router";
// import { useState } from "react";
// import { Alert, StyleSheet, TextInput } from "react-native";

// import AppText from "../src/components/ui/AppText";
// import Screen from "../src/components/ui/Screen";

// import { savePersonalWord } from "../src/services/firestore/personalWords";

// export default function AddWord() {
//   const [word, setWord] = useState("");
//   const [meaning, setMeaning] = useState("");
//   const [example, setExample] = useState("");
//   const [notes, setNotes] = useState("");

//   async function handleSave() {
//     if (!word || !meaning) {
//       Alert.alert("Word and Meaning are required.");
//       return;
//     }

//     await savePersonalWord({
//       word,
//       meaning,
//       example,
//       notes,
//     });

//     router.back();
//   }

//   return (
//     <Screen>
//       <AppText variant="h2" style={styles.title}>
//         Add Word
//       </AppText>

//       <TextInput
//         style={styles.input}
//         placeholder="Word"
//         value={word}
//         onChangeText={setWord}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Meaning"
//         value={meaning}
//         onChangeText={setMeaning}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Example"
//         value={example}
//         onChangeText={setExample}
//       />

//       <TextInput
//         style={[styles.input, styles.notes]}
//         placeholder="Notes"
//         value={notes}
//         onChangeText={setNotes}
//         multiline
//       />

//       <AppText style={styles.button} onPress={handleSave}>
//         Save
//       </AppText>
//     </Screen>
//   );
// }

// const styles = StyleSheet.create({
//   title: {
//     marginBottom: 20,
//   },

//   input: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 15,
//     marginBottom: 15,
//   },

//   notes: {
//     height: 120,
//     textAlignVertical: "top",
//   },

//   button: {
//     backgroundColor: "#E53935",
//     color: "white",
//     padding: 16,
//     textAlign: "center",
//     borderRadius: 12,
//     overflow: "hidden",
//   },
// });

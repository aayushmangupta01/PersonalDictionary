// import { Picker } from "@react-native-picker/picker";
// import { router } from "expo-router";
// import { useState } from "react";
// import { Alert, StyleSheet, TextInput } from "react-native";

// import AppText from "../src/components/ui/AppText";
// import Screen from "../src/components/ui/Screen";

// import { savePersonalWord } from "../src/services/firestore/personalWords";

// export default function AddWord() {
//   const [word, setWord] = useState("");
//   const [meaning, setMeaning] = useState("");
//   const [partOfSpeech, setPartOfSpeech] = useState("");
//   const [example, setExample] = useState("");
//   const [notes, setNotes] = useState("");

//   async function handleSave() {
//     if (!word.trim()) {
//       Alert.alert("Please enter a word.");
//       return;
//     }

//     await savePersonalWord({
//       word: word.trim(),
//       meaning: meaning.trim(),
//       partOfSpeech,
//       example: example.trim(),
//       notes: notes.trim(),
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
//         placeholder="Word *"
//         value={word}
//         onChangeText={setWord}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Meaning"
//         value={meaning}
//         onChangeText={setMeaning}
//       />

//       <Picker
//         selectedValue={partOfSpeech}
//         onValueChange={setPartOfSpeech}
//         style={styles.picker}
//       >
//         <Picker.Item label="Part of Speech" value="" />
//         <Picker.Item label="Noun" value="Noun" />
//         <Picker.Item label="Verb" value="Verb" />
//         <Picker.Item label="Adjective" value="Adjective" />
//         <Picker.Item label="Adverb" value="Adverb" />
//         <Picker.Item label="Pronoun" value="Pronoun" />
//         <Picker.Item label="Preposition" value="Preposition" />
//         <Picker.Item label="Conjunction" value="Conjunction" />
//         <Picker.Item label="Interjection" value="Interjection" />
//         <Picker.Item label="Phrase" value="Phrase" />
//         <Picker.Item label="Idiom" value="Idiom" />
//         <Picker.Item label="Other" value="Other" />
//       </Picker>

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
//     fontSize: 16,
//   },

//   picker: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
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

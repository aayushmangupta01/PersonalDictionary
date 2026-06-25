const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

const axios = require("axios");
const fs = require("fs");
const path = require("path");

const words = require("../data/words.json");

let serviceAccount;

const localKey = path.join(__dirname, "../serviceAccountKey.json");

if (fs.existsSync(localKey)) {
  console.log("Using local Firebase key...");
  serviceAccount = require(localKey);
} else {
  console.log("Using GitHub Secrets...");

  serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  };
}

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

function getTodayIndex() {
  const startDate = new Date("2026-01-01");
  const today = new Date();

  startDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));

  return diffDays % words.length;
}

async function fetchWord(word) {
  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

  const response = await axios.get(url);

  return response.data[0];
}

function extractBestDefinition(entry) {
  for (const meaning of entry.meanings ?? []) {
    for (const definition of meaning.definitions ?? []) {
      return {
        meaning: definition.definition ?? "",
        example: definition.example ?? "No example available.",
        partOfSpeech: meaning.partOfSpeech ?? "",
      };
    }
  }

  return {
    meaning: "",
    example: "No example available.",
    partOfSpeech: "",
  };
}

async function updateTodayWord() {
  let index = getTodayIndex();

  for (let i = 0; i < words.length; i++) {
    const word = words[index];

    try {
      console.log(`Trying: ${word}`);

      const entry = await fetchWord(word);

      const best = extractBestDefinition(entry);

      await db
        .collection("todayWord")
        .doc("current")
        .set({
          wordId: entry.word.toLowerCase(),
          word: entry.word,
          phonetic: entry.phonetic ?? "",
          meaning: best.meaning,
          example: best.example,
          partOfSpeech: best.partOfSpeech,
          source: "daily",
          updatedAt: FieldValue.serverTimestamp(),
        });

      console.log(`Today's word updated: ${entry.word}`);

      return;
    } catch (err) {
      console.log(`${word} failed. Trying next word...`);

      index = (index + 1) % words.length;
    }
  }

  throw new Error("No valid word found.");
}

updateTodayWord()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

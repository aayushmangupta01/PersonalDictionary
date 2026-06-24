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

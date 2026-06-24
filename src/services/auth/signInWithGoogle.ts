import { GoogleSignin, statusCodes } from "./google";

import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";

import { auth } from "../firebase/firebase";
import { createOrUpdateUser } from "../firestore/users";

export async function signInWithGoogle() {
  try {
    console.log("1. Function started");

    await GoogleSignin.hasPlayServices();
    console.log("2. Play Services OK");

    const response = await GoogleSignin.signIn();
    console.log("3. Google Sign In response:", response);

    const idToken = response.data?.idToken;
    console.log("4. ID Token:", idToken);

    if (!idToken) {
      throw new Error("No ID Token");
    }

    const credential = GoogleAuthProvider.credential(idToken);
    console.log("5. Credential created");

    const userCredential = await signInWithCredential(auth, credential);
    console.log("6. Firebase Sign In Success");

    await createOrUpdateUser(userCredential.user);
    console.log("7. User document created/updated");

    return userCredential.user;
  } catch (error: any) {
    console.log("❌ ERROR:", error);

    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      return null;
    }

    throw error;
  }
}

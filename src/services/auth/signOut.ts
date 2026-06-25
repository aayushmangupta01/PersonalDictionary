import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { signOut } from "firebase/auth";

import { auth } from "../firebase/firebase";

export async function signOutUser() {
  try {
    await GoogleSignin.signOut();
  } catch {}

  await signOut(auth);
}

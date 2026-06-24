import { Button } from "react-native";
import Screen from "../../src/components/ui/Screen";

import { db } from "../../src/services/firebase/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Profile() {
  async function testFirebase() {
  try {
    await setDoc(doc(db, "test", "first"), {
      message: "Hello Firebase",
      createdAt: new Date().toISOString(),
    });

    console.log("Firebase Connected!");
  } catch (error: any) {
    console.log("ERROR CODE:", error.code);
    console.log("ERROR MESSAGE:", error.message);
    console.log(error);
  }
}

  return (
    <Screen>
      <Button
        title="Test Firebase"
        onPress={testFirebase}
      />
    </Screen>
  );
}
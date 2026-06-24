import { router } from "expo-router";

import AppButton from "../../src/components/ui/AppButton";
import AppCard from "../../src/components/ui/AppCard";
import AppText from "../../src/components/ui/AppText";
import Screen from "../../src/components/ui/Screen";

import { signInWithGoogle } from "../../src/services/auth/signInWithGoogle";

export default function Welcome() {
  const handleSignIn = async () => {
    try {
      console.log("Sign In button pressed");

      const user = await signInWithGoogle();

      if (user) {
        console.log("Logged in:", user);

        router.replace("/(tabs)/home");
      }
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  return (
    <Screen>
      <AppCard>
        <AppText variant="h1">Welcome 👋</AppText>

        <AppText>
          Learn one new word every day and build your own personal dictionary.
        </AppText>

        <AppButton
          title="Continue as Guest"
          onPress={() => router.replace("/(tabs)/home")}
        />

        <AppButton title="Sign In with Google" onPress={handleSignIn} />
      </AppCard>
    </Screen>
  );
}

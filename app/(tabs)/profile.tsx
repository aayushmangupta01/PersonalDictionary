import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";

import AppText from "../../src/components/ui/AppText";
import Screen from "../../src/components/ui/Screen";

import { signOutUser } from "../../src/services/auth/signOut";
import { auth } from "../../src/services/firebase/firebase";
import { getDictionaryStats } from "../../src/services/firestore/getDictionaryStats";

export default function Profile() {
  const user = auth.currentUser;

  const [stats, setStats] = useState({
    saved: 0,
    favourites: 0,
  });

  useEffect(() => {
    async function loadStats() {
      const result = await getDictionaryStats();
      setStats(result);
    }

    loadStats();
  }, []);

  async function handleSignOut() {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          try {
            await signOutUser();
            router.replace("/(auth)/welcome");
          } catch {
            Alert.alert("Error", "Failed to sign out.");
          }
        },
      },
    ]);
  }

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="h2">{user?.displayName ?? "User"}</AppText>

        <AppText style={styles.email}>{user?.email}</AppText>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.leftRow}>
            <Ionicons name="bookmark-outline" size={22} color="#E53935" />
            <AppText style={styles.rowText}>Saved Words</AppText>
          </View>

          <AppText>{stats.saved}</AppText>
        </View>

        <View style={styles.row}>
          <View style={styles.leftRow}>
            <Ionicons name="heart-outline" size={22} color="#E53935" />
            <AppText style={styles.rowText}>Favourite Words</AppText>
          </View>

          <AppText>{stats.favourites}</AppText>
        </View>
      </View>

      <View style={styles.menu}>
        <Pressable style={styles.menuItem}>
          <Ionicons name="star-outline" size={22} color="#E53935" />
          <AppText style={styles.menuText}>Rate App</AppText>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Ionicons name="share-social-outline" size={22} color="#E53935" />
          <AppText style={styles.menuText}>Share App</AppText>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Ionicons name="document-text-outline" size={22} color="#E53935" />
          <AppText style={styles.menuText}>Privacy Policy</AppText>
        </Pressable>

        <Pressable
          style={styles.menuItem}
          onPress={() => router.push("/about")}
        >
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#E53935"
          />
          <AppText style={styles.menuText}>About</AppText>
        </Pressable>
      </View>

      <Pressable style={styles.logoutButton} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={22} color="white" />
        <AppText style={styles.logoutText}>Sign Out</AppText>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 10,
    marginBottom: 24,
  },

  email: {
    marginTop: 6,
    color: "#777",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  rowText: {
    marginLeft: 10,
  },

  menu: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginTop: 20,
    paddingVertical: 6,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
  },

  menuText: {
    marginLeft: 16,
    fontSize: 16,
  },

  logoutButton: {
    marginTop: 24,
    backgroundColor: "#E53935",
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "white",
    marginLeft: 10,
    fontWeight: "600",
    fontSize: 16,
  },
});

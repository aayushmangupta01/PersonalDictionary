import { StyleSheet, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { theme, spacing, radius } from "../../../theme";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchBar({
  value,
  onChangeText,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={22}
        color={theme.textSecondary}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search any word..."
        placeholderTextColor={theme.textSecondary}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.surface,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    height: 56,
  },

  input: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 16,
    color: theme.text,
  },
});
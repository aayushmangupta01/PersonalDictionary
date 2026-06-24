import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  selected: "saved" | "favourites";
  onChange: (value: "saved" | "favourites") => void;
};

export default function SegmentedControl({ selected, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.tab, selected === "saved" && styles.active]}
        onPress={() => onChange("saved")}
      >
        <Text>Saved</Text>
      </Pressable>

      <Pressable
        style={[styles.tab, selected === "favourites" && styles.active]}
        onPress={() => onChange("favourites")}
      >
        <Text>Favourites</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#eee",
    borderRadius: 12,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
  },

  active: {
    backgroundColor: "#E53935",
  },
});

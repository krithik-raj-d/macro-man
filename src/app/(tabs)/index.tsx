import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { globalStyles } from "../styles/global";

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <Text style={styles.date}>Monday, March 16</Text>
      <Link href="/meals" style={globalStyles.sectionTitle}>
        Meals
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: "#a0a0b0",
    marginTop: 4,
    marginBottom: 30,
    alignSelf: "center",
  },
});

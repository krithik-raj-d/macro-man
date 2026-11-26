import { Stack } from "expo-router";
import { colors } from "./styles/global";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: "#ffffff",
      }}
    >
      <Stack.Screen
        name="index"
        options={{ headerShown: false, title: "Back" }}
      />
      <Stack.Screen name="meals" options={{ title: "Meals" }} />
    </Stack>
  );
}

import { router } from "expo-router";
import { useState } from "react";
import { Image, View } from "react-native";
import { Button, Card, Divider, Text, useTheme } from "react-native-paper";
import { useAuth } from "../../src/auth/AuthContext";

export default function StudentHome() {
  const theme = useTheme();
  const { logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      router.replace("/(auth)/sign-in");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
      <Card style={{ borderRadius: 16, elevation: 3 }}>
        <Card.Content style={{ gap: 16 }}>
          <View style={{ alignItems: "center", marginTop: 4 }}>
            <Image
              source={require("../../assets/images/icon.png")}
              style={{ width: 56, height: 56, opacity: 0.9 }}
            />
          </View>

          <View style={{ alignItems: "center" }}>
            <Text variant="headlineSmall" style={{ fontWeight: "600" }}>
              Student — Dashboard
            </Text>
            <Text
              variant="bodyMedium"
              style={{ opacity: 0.7, marginTop: 4, textAlign: "center" }}
            >
              Vezi cursurile disponibile și participă la sesiunile active.
            </Text>
          </View>

          <Divider />

          <Button
            mode="contained"
            onPress={() => router.push("./classes")}
            icon="book-open-variant"
          >
            Vezi cursuri disponibile
          </Button>

          <Button
            mode="outlined"
            onPress={handleLogout}
            loading={loggingOut}
            disabled={loggingOut}
            icon="logout"
            textColor={theme.colors.error}
          >
            Delogare
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

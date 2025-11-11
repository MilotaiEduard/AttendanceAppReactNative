import { router } from "expo-router";
import { useState } from "react";
import { Image, View } from "react-native";
import { Button, Card, Divider, Text, useTheme } from "react-native-paper";
import { useAuth } from "../../src/auth/AuthContext";

export default function TeacherHome() {
  const theme = useTheme();
  const { logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout(); // semnează ieșirea din Firebase
      router.replace("/(auth)/sign-in"); // duce direct la login
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: theme.colors.background,
        justifyContent: "center",
      }}
    >
      <Card style={{ borderRadius: 16, elevation: 3 }}>
        <Card.Content style={{ gap: 16, alignItems: "center" }}>
          {/* Logo */}
          <Image
            source={require("../../assets/images/icon.png")}
            style={{ width: 72, height: 72, opacity: 0.9, marginBottom: 4 }}
          />

          <Text
            variant="headlineSmall"
            style={{ fontWeight: "600", textAlign: "center" }}
          >
            Profesor – Dashboard
          </Text>
          <Text
            variant="bodyMedium"
            style={{ opacity: 0.7, textAlign: "center", marginBottom: 8 }}
          >
            Administrează-ți cursurile și sesiunile de prezență
          </Text>

          <Divider />

          <Button
            mode="contained"
            onPress={() => router.push("./classes")}
            style={{ width: "100%" }}
          >
            Cursurile mele
          </Button>

          <Button
            mode="outlined"
            onPress={handleLogout}
            loading={loggingOut}
            disabled={loggingOut}
            textColor={theme.colors.error}
            style={{ width: "100%" }}
          >
            Delogare
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

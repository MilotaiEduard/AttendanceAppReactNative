import { Link, router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  View,
} from "react-native";
import {
  Button,
  Card,
  Divider,
  HelperText,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { auth } from "../../config/firebaseConfig";

export default function SignIn() {
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const emailError = !!email && !/^\S+@\S+\.\S+$/.test(email);

  const onLogin = async () => {
    setErr("");
    if (!email || !password) {
      setErr("Te rog completează email și parolă.");
      return;
    }
    if (emailError) {
      setErr("Format email invalid.");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/");
    } catch (e: any) {
      console.error(e);
      setErr(e?.message ?? "Autentificare eșuată");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingHorizontal: 16,
      }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Card style={{ borderRadius: 16, elevation: 3 }}>
          <Card.Content style={{ gap: 16 }}>
            {/* Logo (opțional) */}
            <View style={{ alignItems: "center", marginTop: 4 }}>
              <Image
                source={require("../../assets/images/icon.png")}
                style={{ width: 56, height: 56, opacity: 0.9 }}
              />
            </View>

            <View style={{ alignItems: "center" }}>
              <Text variant="headlineSmall" style={{ fontWeight: "600" }}>
                Bun venit în Attendance
              </Text>
              <Text
                variant="bodyMedium"
                style={{ opacity: 0.7, marginTop: 4, textAlign: "center" }}
              >
                Autentifică-te pentru a continua
              </Text>
            </View>

            <Divider />

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              left={<TextInput.Icon icon="email-outline" />}
              error={emailError}
            />
            <HelperText type={emailError ? "error" : "info"} visible={!!email}>
              {emailError ? "Te rog introdu un email valid." : "Ex: nume@domeniu.com"}
            </HelperText>

            <TextInput
              label="Parolă"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secure}
              autoComplete="password"
              left={<TextInput.Icon icon="lock-outline" />}
              right={
                <TextInput.Icon
                  icon={secure ? "eye-off" : "eye"}
                  onPress={() => setSecure((s) => !s)}
                />
              }
            />

            {err ? (
              <Text style={{ color: theme.colors.error, marginTop: -4 }}>
                {err}
              </Text>
            ) : null}

            <Button
              mode="contained"
              onPress={onLogin}
              loading={loading}
              disabled={loading || !email || !password || emailError}
              style={{ marginTop: 4 }}
            >
              Intră în cont
            </Button>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                gap: 6,
                marginTop: 6,
              }}
            >
              <Text>Nu ai cont?</Text>
              <Link href="/(auth)/sign-up" asChild>
                <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>
                  Creează-ți cont
                </Text>
              </Link>
            </View>
          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}

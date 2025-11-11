import { Link, router } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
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
  RadioButton,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { auth, db } from "../../config/firebaseConfig";

export default function SignUp() {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [role, setRole] = useState<"teacher" | "student">("student");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const emailError = !!email && !/^\S+@\S+\.\S+$/.test(email);
  const passwordWeak = !!password && password.length < 6; // Firebase cere >= 6

  const onRegister = async () => {
    setErr("");
    if (!name || !email || !password) {
      setErr("Completează toate câmpurile.");
      return;
    }
    if (emailError) {
      setErr("Format email invalid.");
      return;
    }
    if (passwordWeak) {
      setErr("Parola trebuie să aibă cel puțin 6 caractere.");
      return;
    }

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: name.trim() });
      }
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        email: email.trim(),
        displayName: name.trim(),
        role,
        createdAt: Date.now(),
      });
      router.replace("/");
    } catch (e: any) {
      console.error(e);
      setErr(e?.message ?? "Înregistrare eșuată");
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
                Creează cont
              </Text>
              <Text
                variant="bodyMedium"
                style={{ opacity: 0.7, marginTop: 4, textAlign: "center" }}
              >
                Alege rolul și datele tale pentru a începe
              </Text>
            </View>

            <Divider />

            <TextInput
              label="Nume"
              value={name}
              onChangeText={setName}
              left={<TextInput.Icon icon="account-outline" />}
            />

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
              autoComplete="password-new"
              left={<TextInput.Icon icon="lock-outline" />}
              right={
                <TextInput.Icon
                  icon={secure ? "eye-off" : "eye"}
                  onPress={() => setSecure((s) => !s)}
                />
              }
              error={passwordWeak}
            />
            <HelperText type={passwordWeak ? "error" : "info"} visible={!!password}>
              {passwordWeak ? "Minim 6 caractere." : "Folosește litere și cifre pentru o parolă mai sigură."}
            </HelperText>

            {/* Rol */}
            <View style={{ marginTop: 4 }}>
              <Text variant="titleSmall" style={{ marginBottom: 6 }}>
                Rol
              </Text>
              <RadioButton.Group onValueChange={(v) => setRole(v as any)} value={role}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton value="student" />
                    <Text>Student</Text>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton value="teacher" />
                    <Text>Profesor</Text>
                  </View>
                </View>
              </RadioButton.Group>
            </View>

            {err ? (
              <Text style={{ color: theme.colors.error }}>
                {err}
              </Text>
            ) : null}

            <Button
              mode="contained"
              onPress={onRegister}
              loading={loading}
              disabled={
                loading ||
                !name ||
                !email ||
                !password ||
                emailError ||
                passwordWeak
              }
              style={{ marginTop: 4 }}
            >
              Creează cont
            </Button>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                gap: 6,
                marginTop: 6,
              }}
            >
              <Text>Ai deja cont?</Text>
              <Link href="/(auth)/sign-in" asChild>
                <Text style={{ color: theme.colors.primary, fontWeight: "600" }}>
                  Autentifică-te
                </Text>
              </Link>
            </View>
          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}

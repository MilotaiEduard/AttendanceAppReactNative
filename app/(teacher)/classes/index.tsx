import { router } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import {
  ActivityIndicator,
  Avatar,
  Button,
  Card,
  Divider,
  FAB,
  Searchbar,
  Text,
  useTheme,
} from "react-native-paper";
import { db } from "../../../config/firebaseConfig";
import { useAuth } from "../../../src/auth/AuthContext";

type ClassItem = {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
  recurrence?: string;
};

export default function TeacherClasses() {
  const theme = useTheme();
  const { user } = useAuth();
  const [items, setItems] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [qText, setQText] = useState("");

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const qRef = query(collection(db, "classes"), where("teacherId", "==", user.uid));
      const snap = await getDocs(qRef);
      const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setItems(rows);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const t = qText.trim().toLowerCase();
    if (!t) return items;
    return items.filter((c) => c.name?.toLowerCase().includes(t));
  }, [items, qText]);

  const fmt = (s?: string) => (s ? new Date(s).toLocaleString() : "-");

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Card style={{ borderRadius: 16 }}>
        <Card.Content style={{ gap: 10 }}>
          <Text variant="headlineSmall" style={{ fontWeight: "600" }}>
            Cursurile mele
          </Text>
          <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
            Administrează și deschide rapid sesiuni de prezență
          </Text>

          <Divider style={{ marginVertical: 6 }} />

          <Searchbar
            placeholder="Caută după nume de curs…"
            value={qText}
            onChangeText={setQText}
          />

          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text variant="labelLarge">Total: {items.length}</Text>
            <Text variant="labelLarge">Filtrate: {filtered.length}</Text>
          </View>

          <Button mode="contained" onPress={() => router.push("/classes/new")} icon="plus">
            Adaugă curs
          </Button>
        </Card.Content>
      </Card>

      {loading && items.length === 0 ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8, opacity: 0.7 }}>Se încarcă…</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          refreshing={loading}
          onRefresh={load}
          ListEmptyComponent={
            !loading ? (
              <Card style={{ marginTop: 12 }}>
                <Card.Content style={{ alignItems: "center", gap: 6 }}>
                  <Text variant="titleMedium">Nu ai încă niciun curs</Text>
                  <Text style={{ opacity: 0.7, textAlign: "center" }}>
                    Apasă „Adaugă curs” pentru a crea primul tău curs.
                  </Text>
                </Card.Content>
              </Card>
            ) : null
          }
          renderItem={({ item }) => (
            <Card
              style={{ marginVertical: 6, borderRadius: 14 }}
              onPress={() => router.push(`/classes/${item.id}`)}
            >
              <Card.Title
                title={item.name}
                subtitle={`Recurență: ${item.recurrence ?? "none"}`}
                left={(props) => <Avatar.Icon {...props} icon="book-outline" />}
                right={(props) => <Avatar.Icon {...props} icon="chevron-right" />}
              />
              <Card.Content style={{ gap: 2, marginBottom: 8 }}>
                <Text>Start: {fmt(item.startDate)}</Text>
                <Text>End: {fmt(item.endDate)}</Text>
              </Card.Content>
            </Card>
          )}
        />
      )}

      <FAB
        icon="plus"
        onPress={() => router.push("/classes/new")}
        style={{
          position: "absolute",
          right: 20,
          bottom: 20,
          backgroundColor: theme.colors.primary,
        }}
        color={theme.colors.onPrimary}
        rippleColor="rgba(255,255,255,0.2)"
      />
    </View>
  );
}

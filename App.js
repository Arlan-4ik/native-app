import { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  useEffect(() => {
    AsyncStorage.getItem("userName").then((value) => {
      if (value) setName(value);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Привет, {name || "Гость"}!</Text>
      <Text style={styles.count}>Счётчик: {count}</Text>
      <Button title="+" onPress={() => setCount(count + 1)} />
      <Button title="Перейти в профиль" onPress={() => {}} />
      <Link href="/profile" style={styles.link}>Открыть профиль</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  count: { fontSize: 20, marginVertical: 10 },
  link: { marginTop: 20, color: "blue" },
});

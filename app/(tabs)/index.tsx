import { useState } from 'react';
import DrawerMenu from '@/components/DrawerMenu';
import Colors from "@/constants/Colors";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Greeting dynamique selon l'heure
function getGreeting() {
  const h = new Date().getHours();
  if (h >= 0 && h < 5) return { msg: "Vous êtes un noctambule" };
  if (h >= 5 && h < 9) return { msg: "Vous êtes matinal" };
  if (h >= 9 && h < 12) return { msg: "Bonjour" };
  if (h >= 12 && h < 14) return { msg: "Bon appétit" };
  if (h >= 14 && h < 18) return { msg: "Bon après-midi" };
  if (h >= 18 && h < 21) return { msg: "Bonsoir" };
  return { msg: "Bonne soirée" };
}

// Data des news
const NEWS = [
  {
    id: "1",
    tag: " Tendance",
    title: "Top 10 langages les plus demandés en 2026",
    meta: "Stack Overflow · 2h",
    color: "#f7df1e",
  },
  {
    id: "2",
    tag: " Classement",
    title: "Python reste #1 pour la 5ème année consécutive",
    meta: "TIOBE Index · 1j",
    color: "#61dafb",
  },
  {
    id: "3",
    tag: " Nouveau",
    title: "Rust entre dans le top 5 des langages back-end",
    meta: "GitHub Report · 3j",
    color: "#ff6b35",
  },
  {
    id: "4",
    tag: " Conseil",
    title: "Quel langage apprendre pour l'IA en Afrique ?",
    meta: "Axe-Code Blog · 5j",
    color: "#a78bfa",
  },
];

// Data des langages avec vrais logos
const LANGUAGES = [
  {
    id: "1",
    logo: require("@/assets/images/python-original.svg"),
    name: "Python",
  },
  {
    id: "2",
    logo: require("@/assets/images/javascript-original.svg"),
    name: "JavaScript",
  },
  {
    id: "3",
    logo: require("@/assets/images/java-original.svg"),
    name: "Java",
  },
  {
    id: "4",
    logo: require("@/assets/images/dart-original.svg"),
    name: "Dart",
  },
  {
    id: "5",
    logo: require("@/assets/images/react-original.svg"),
    name: "React",
  },
  {
    id: "6",
    logo: require("@/assets/images/rust-original.svg"),
    name: "Rust",
  },
  {
    id: "7",
    logo: require("@/assets/images/nodejs-original.svg"),
    name: "Node.js",
  },
  {
    id: "8",
    logo: require("@/assets/images/scala-original.svg"),
    name: "Scala",
  },
  {
    id: "9",
    logo: require("@/assets/images/html5-original.svg"),
    name: "HTML",
  },
  {
    id: "10",
    logo: require("@/assets/images/css3-original.svg"),
    name: "CSS",
  },
];

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const greeting = getGreeting();

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuBtn} onPress={() => setDrawerOpen(true)}>
          <View style={[styles.menuLine, { width: 20 }]} />
          <View style={[styles.menuLine, { width: 14 }]} />
          <View style={[styles.menuLine, { width: 18 }]} />
        </TouchableOpacity>
        <Text style={styles.headerLogo}>
          <Text style={styles.slash}>//</Text>AXE-CODE
        </Text>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* GREETING */}
        <View style={styles.greeting}>
          <Text style={styles.greetingSub}>{greeting.msg}, Sibli 👋</Text>
          <Text style={styles.greetingMain}>
            Que veux-tu{"\n"}apprendre aujourd'hui ?
          </Text>
        </View>

        {/* NEWS SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Actus Tech</Text>
          <Text style={styles.sectionMore}>Voir tout →</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 22, gap: 10 }}
        >
          {NEWS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.newsCard, { borderTopColor: item.color }]}
            >
              <Text style={[styles.newsTag, { color: item.color }]}>
                {item.tag}
              </Text>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsMeta}>{item.meta}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* LANGUAGE CHIPS */}
        <View style={[styles.sectionHeader, { marginTop: 80 }]}>
          <Text style={styles.sectionTitle}>Choisir un langage</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 22, gap: 10 }}
        >
          {LANGUAGES.map((item) => (
            <TouchableOpacity key={item.id} style={styles.langChip}>
              <Image
                source={item.logo}
                style={styles.chipLogo}
                resizeMode="contain"
              />
              <Text style={styles.chipName}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 30 }} />
      </ScrollView>
      <DrawerMenu visible={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  menuBtn: { gap: 5, justifyContent: "center" },
  menuLine: { height: 1.5, backgroundColor: Colors.text2, borderRadius: 2 },
  headerLogo: {
    fontFamily: "monospace",
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    letterSpacing: 1,
  },
  slash: { color: Colors.accent },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.bg,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  avatarText: { fontSize: 13, fontWeight: "600", color: Colors.accent },

  // Greeting
  greeting: { paddingHorizontal: 22, paddingTop: 24, paddingBottom: 28,marginBottom: 40, },
  greetingSub: {
    fontSize: 14,
    color: Colors.text2,
    marginBottom: 8,
    fontWeight: "400",
  },
  greetingMain: {
    fontSize: 24,
    color: Colors.text,
    fontWeight: "700",
    lineHeight: 40,
  },

  // Section
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text2,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  sectionMore: { fontSize: 11, color: Colors.text2 },

  // News
  newsCard: {
    width: 200,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 30,
    borderTopWidth: 2,
  },
  newsTag: {
    fontSize: 9,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  newsTitle: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.text,
    lineHeight: 18,
    marginBottom: 20,
  },
  newsMeta: { fontSize: 10, color: Colors.text3 },

  // Lang chips
  langChip: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 8,
    minWidth: 75,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipLogo: { width: 40, height: 40 },
  chipName: { fontSize: 10, fontWeight: "500", color: Colors.text2 },
});

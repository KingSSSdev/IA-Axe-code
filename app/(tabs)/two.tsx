import Colors from "@/constants/Colors";
import { askGroq } from "@/services/claude";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const LANGUAGES = [
  "Python",
  "JS",
  "TypeScript",
  "Dart",
  "React",
  "Rust",
  "SQL",
  "Node.js",
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content:
        "Salut ! 👋 Je suis Axe-Code, ton assistant pour apprendre à coder. Choisis un langage et pose-moi ta première question !",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Python");
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const history = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await askGroq(history, selectedLang);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: " Erreur de connexion. Vérifie ta clé API.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>
          <Text style={{ color: Colors.accent }}>//</Text>AXE-CODE
        </Text>
        <View style={styles.langBadge}>
          <Text style={styles.langBadgeText}>{selectedLang}</Text>
        </View>
      </View>

      {/* LANGUAGE CHIPS */}
      <FlatList
        data={LANGUAGES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.chipsContainer}
        style={styles.chipsList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.chip, selectedLang === item && styles.chipActive]}
            onPress={() => setSelectedLang(item)}
          >
            <Text
              style={[
                styles.chipText,
                selectedLang === item && styles.chipTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* MESSAGES */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === "user" ? styles.bubbleUser : styles.bubbleAI,
            ]}
          >
            {item.role === "assistant" && (
              <Text style={styles.bubbleSender}>Axe-Code AI</Text>
            )}
            <Text
              style={[
                styles.bubbleText,
                item.role === "user" && { color: "#fff" },
              ]}
            >
              {item.content}
            </Text>
          </View>
        )}
      />

      {/* TYPING INDICATOR */}
      {loading && (
        <View style={styles.typingWrap}>
          <View style={styles.bubbleAI}>
            <Text style={styles.bubbleSender}>Axe-Code AI</Text>
            <ActivityIndicator size="small" color={Colors.accent} />
          </View>
        </View>
      )}

      {/* INPUT */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "iOS" ? "padding" : "height"}
      >
        <View style={styles.inputArea}>
          <View style={styles.inputBox}>
            <TouchableOpacity style={styles.plusBtn}>
              <Text style={styles.plusText}>+</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder={`Message /Axe-code...`}
              placeholderTextColor={Colors.text3}
              value={input}
              onChangeText={setInput}
              multiline
              onSubmitEditing={sendMessage}
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <Text style={styles.sendIcon}>➤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  headerLogo: {
    fontFamily: "monospace",
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    letterSpacing: 1,
  },
  langBadge: {
    backgroundColor: "rgba(0,230,118,0.08)",
    borderWidth: 1,
    borderColor: "rgba(0,230,118,0.25)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  langBadgeText: { fontSize: 11, color: Colors.accent, fontWeight: "600" },
  chipsList: { maxHeight: 50, flexGrow: 0 },
  chipsContainer: { paddingHorizontal: 22, gap: 8, alignItems: "center" },
  chip: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipActive: {
    borderColor: Colors.accent,
    backgroundColor: "rgba(0,230,118,0.08)",
  },
  chipText: { fontSize: 12, color: Colors.text2, fontWeight: "500" },
  chipTextActive: { color: Colors.accent },
  messagesList: { padding: 16, gap: 12 },
  bubble: { maxWidth: "80%", borderRadius: 16, padding: 12 },
  bubbleAI: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: Colors.accent,
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  bubbleSender: {
    fontSize: 9,
    color: Colors.accent,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  bubbleText: { fontSize: 13, color: Colors.text, lineHeight: 20 },
  typingWrap: { paddingHorizontal: 16, paddingBottom: 4 },
  inputArea: {
    padding: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: Colors.surface2,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  plusBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surface3,
    justifyContent: "center",
    alignItems: "center",
  },
  plusText: { fontSize: 18, color: Colors.text2, lineHeight: 22 },
  input: { flex: 1, fontSize: 14, color: Colors.text, maxHeight: 100 },
  sendBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  sendIcon: { fontSize: 14, color: "#000", fontWeight: "700" },
});

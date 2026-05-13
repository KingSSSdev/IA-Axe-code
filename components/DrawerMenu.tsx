import Colors from "@/constants/Colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useEffect, useRef } from "react";
import {
    Animated,
    Dimensions,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");
const DRAWER_WIDTH = width * 0.78;

type Props = {
  visible: boolean;
  onClose: () => void;
};

const RECENT_CONVERSATIONS = [
  { id: "1", title: "Apprendre Python - Les bases" },
  { id: "2", title: "JavaScript ES6 — fonctions" },
  { id: "3", title: "TypeScript interfaces et types" },
  { id: "4", title: "React Native navigation" },
  { id: "5", title: "SQL jointures avancées" },
];

export default function DrawerMenu({ visible, onClose }: Props) {
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: visible ? 0 : -DRAWER_WIDTH,
        duration: visible ? 280 : 240,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: visible ? 1 : 0,
        duration: visible ? 280 : 240,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.root}>
      {/* Overlay */}
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View style={[styles.overlayBg, { opacity: fadeAnim }]} />
      </Pressable>

      {/* Drawer */}
      <Animated.View
        style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}
      >
        {/* Logo */}
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerLogo}>
            <Text style={{ color: Colors.accent }}>//</Text>AXE-CODE
          </Text>
        </View>

        {/* Nouvelle conversation */}
        <TouchableOpacity style={styles.newConvBtn}>
          <FontAwesome name="plus-circle" size={18} color={Colors.accent} />
          <Text style={styles.newConvText}>Nouvelle conversation</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* Conversations récentes */}
        <Text style={styles.recentLabel}>Récentes</Text>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {RECENT_CONVERSATIONS.map((conv) => (
            <TouchableOpacity
              key={conv.id}
              style={styles.convRow}
              onPress={onClose}
            >
              <FontAwesome name="commenting-o" size={14} color={Colors.text3} />
              <Text style={styles.convTitle} numberOfLines={1}>
                {conv.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.divider} />

        {/* Footer */}
        <View style={styles.drawerFooter}>
          <View style={styles.footerAvatar}>
            <Text style={styles.footerAvatarText}>S</Text>
          </View>
          <Text style={styles.footerName}>Sibli</Text>
          <TouchableOpacity style={styles.settingsBtn}>
            <FontAwesome name="cog" size={18} color={Colors.text2} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  overlayBg: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)" },
  drawer: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: Colors.bg,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingTop: 60,
  },
  drawerHeader: { paddingHorizontal: 24, marginBottom: 28 },
  drawerLogo: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "monospace",
    letterSpacing: 1,
  },
  newConvBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  newConvText: { fontSize: 15, color: Colors.accent, fontWeight: "500" },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
    marginHorizontal: 24,
  },
  recentLabel: {
    fontSize: 11,
    color: Colors.text3,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    paddingHorizontal: 24,
    marginBottom: 8,
    marginTop: 4,
  },
  convRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  convTitle: { fontSize: 14, color: Colors.text2, flex: 1 },
  drawerFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  footerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  footerAvatarText: { fontSize: 13, fontWeight: "700", color: "#000" },
  footerName: { fontSize: 14, color: Colors.text, fontWeight: "500", flex: 1 },
  settingsBtn: { padding: 4 },
});

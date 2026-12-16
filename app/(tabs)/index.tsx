import { BrandLogo } from "@/components/BrandLogo";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const colors = {
  ink: "#173b2c",
  muted: "#758378",
  paper: "#f4f7ef",
  white: "#ffffff",
  lime: "#c5d873",
  darkGreen: "#102d23",
};

type QuickActionProps = {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  color: string;
  onPress: () => void;
};

function QuickAction({ icon, label, color, onPress }: QuickActionProps) {
  return (
    <Pressable onPress={onPress} style={styles.quickAction}>
      <View style={[styles.quickIcon, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon} size={23} color={colors.ink} />
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
      <MaterialCommunityIcons name="arrow-top-right" size={17} color={colors.muted} />
    </Pressable>
  );
}

export default function HomeScreen() {
  const [roundStarted, setRoundStarted] = useState(false);

  const showComingSoon = (feature: string) => {
    Alert.alert(feature, "Your golf toolkit is getting ready. Check back soon!");
  };

  const startRound = () => {
    setRoundStarted(true);
    Alert.alert("Let's play!", "Round setup is coming soon. Your next great shot is closer than you think.");
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).toUpperCase();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandLockup}>
            <View style={styles.brandMark}>
              <BrandLogo size={48} />
            </View>
            <View>
              <Text style={styles.brandName}>ONE THOUGHT</Text>
              <Text style={styles.brandSport}>G O L F</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => showComingSoon("Your profile")}
            style={styles.profileButton}
          >
            <Text style={styles.profileInitials}>JT</Text>
            <View style={styles.onlineDot} />
          </Pressable>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.eyebrow}>{today}</Text>
          <Text style={styles.greetingTitle}>Good morning, Jordan <Text style={styles.wave}>✳</Text></Text>
          <Text style={styles.greetingSubtitle}>A fresh day. A clean scorecard. Let&apos;s go.</Text>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroOrbLarge} />
          <View style={styles.heroOrbSmall} />
          <View style={styles.heroTopline}>
            <View style={styles.heroPill}>
              <View style={styles.pulseDot} />
              <Text style={styles.heroPillText}>YOUR NEXT ROUND</Text>
            </View>
            <MaterialCommunityIcons name="weather-sunny" size={22} color="#e9f1bd" />
          </View>
          <Text style={styles.heroTitle}>{"One good shot\nat a time."}</Text>
          <Text style={styles.heroDescription}>Make more of the moments that matter.</Text>
          <Pressable onPress={startRound} style={({ pressed }) => [styles.playButton, pressed && styles.pressed]}>
            <MaterialCommunityIcons name={roundStarted ? "check" : "golf-tee"} size={19} color={colors.ink} />
            <Text style={styles.playButtonText}>{roundStarted ? "ROUND READY" : "START A ROUND"}</Text>
            <MaterialCommunityIcons name="arrow-right" size={18} color={colors.ink} />
          </Pressable>
          <View style={styles.flagArt}>
            <View style={styles.flagPole} />
            <View style={styles.flagShape} />
            <View style={styles.holeShadow} />
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Your golf, at a glance</Text>
          <Pressable onPress={() => showComingSoon("Your stats")} style={styles.seeAll}>
            <Text style={styles.seeAllText}>VIEW STATS</Text>
            <MaterialCommunityIcons name="chevron-right" size={17} color={colors.ink} />
          </Pressable>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statBlock}>
            <View style={styles.statIconCircle}>
              <MaterialCommunityIcons name="flag-checkered" size={19} color={colors.ink} />
            </View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>ROUNDS PLAYED</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <View style={[styles.statIconCircle, styles.statIconAlt]}>
              <MaterialCommunityIcons name="golf" size={20} color={colors.ink} />
            </View>
            <Text style={styles.statValue}>18.4</Text>
            <Text style={styles.statLabel}>HANDICAP INDEX</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <View style={[styles.statIconCircle, styles.statIconThird]}>
              <MaterialCommunityIcons name="trending-down" size={19} color={colors.ink} />
            </View>
            <Text style={styles.statValue}>−3.2</Text>
            <Text style={styles.statLabel}>THIS MONTH</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Ready when you are</Text>
          <Text style={styles.sectionCaption}>PICK YOUR NEXT MOVE</Text>
        </View>
        <View style={styles.actionCard}>
          <QuickAction
            icon="clipboard-text-outline"
            label="Keep score"
            color="#e8efd9"
            onPress={() => showComingSoon("Scorecard")}
          />
          <View style={styles.actionSeparator} />
          <QuickAction
            icon="map-marker-radius-outline"
            label="Find a course"
            color="#edf0da"
            onPress={() => showComingSoon("Course finder")}
          />
          <View style={styles.actionSeparator} />
          <QuickAction
            icon="chart-box-outline"
            label="Game insights"
            color="#e4eee6"
            onPress={() => showComingSoon("Game insights")}
          />
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <MaterialCommunityIcons name="lightbulb-on-outline" size={21} color={colors.ink} />
          </View>
          <View style={styles.tipCopy}>
            <Text style={styles.tipEyebrow}>A LITTLE COURSE WISDOM</Text>
            <Text style={styles.tipTitle}>Play the shot in front of you.</Text>
            <Text style={styles.tipBody}>One swing. One moment. That&apos;s all you need to think about.</Text>
          </View>
          <MaterialCommunityIcons name="arrow-top-right" size={18} color={colors.ink} />
        </View>
        <Text style={styles.footerNote}>GOOD GOLF IS A STATE OF MIND.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 22, paddingTop: 10, paddingBottom: 130 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brandLockup: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: {
    width: 50, height: 50, borderRadius: 16, backgroundColor: colors.darkGreen,
    alignItems: "center", justifyContent: "center",
  },
  brandName: { color: colors.ink, fontFamily: "sans-extrabold", fontSize: 13, letterSpacing: 2.2 },
  brandSport: { color: "#87965f", fontFamily: "sans-bold", fontSize: 10, letterSpacing: 3.2, marginTop: 2 },
  profileButton: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: "#dce7d7",
    alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#c9d6c6",
  },
  profileInitials: { color: colors.ink, fontFamily: "sans-bold", fontSize: 13 },
  onlineDot: { position: "absolute", width: 10, height: 10, borderRadius: 5, right: 0, bottom: 1, backgroundColor: "#72a968", borderWidth: 2, borderColor: colors.paper },
  greeting: { marginTop: 27, marginBottom: 19 },
  eyebrow: { color: "#829080", fontFamily: "sans-bold", fontSize: 10, letterSpacing: 1.8 },
  greetingTitle: { color: colors.ink, fontFamily: "sans-bold", fontSize: 24, letterSpacing: -0.8, marginTop: 7 },
  wave: { color: "#89a652", fontSize: 18 },
  greetingSubtitle: { color: colors.muted, fontFamily: "sans-medium", fontSize: 13, marginTop: 5 },
  heroCard: {
    minHeight: 247, overflow: "hidden", borderRadius: 27, backgroundColor: colors.darkGreen,
    padding: 21, justifyContent: "space-between",
  },
  heroOrbLarge: { position: "absolute", width: 224, height: 224, borderRadius: 112, right: -86, top: 43, borderWidth: 1, borderColor: "rgba(213,230,173,0.12)" },
  heroOrbSmall: { position: "absolute", width: 163, height: 163, borderRadius: 82, right: -54, top: 74, borderWidth: 1, borderColor: "rgba(213,230,173,0.1)" },
  heroTopline: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  heroPill: { flexDirection: "row", alignItems: "center", gap: 7, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", paddingHorizontal: 10, paddingVertical: 7 },
  pulseDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.lime },
  heroPillText: { color: "#ecf2df", fontFamily: "sans-bold", fontSize: 9, letterSpacing: 1.2 },
  heroTitle: { color: colors.white, fontFamily: "sans-bold", fontSize: 29, lineHeight: 34, letterSpacing: -0.7, marginTop: 16 },
  heroDescription: { color: "#c0cfc1", fontFamily: "sans-medium", fontSize: 12, marginTop: 1 },
  playButton: { height: 45, alignSelf: "flex-start", borderRadius: 14, paddingHorizontal: 14, marginTop: 15, flexDirection: "row", alignItems: "center", gap: 9, backgroundColor: colors.lime },
  playButtonText: { color: colors.ink, fontFamily: "sans-extrabold", fontSize: 10, letterSpacing: 1 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  flagArt: { position: "absolute", right: 30, bottom: 27, width: 54, height: 100, alignItems: "center", justifyContent: "flex-end" },
  flagPole: { position: "absolute", height: 83, width: 2, backgroundColor: "rgba(229,237,196,0.58)", bottom: 9, right: 13 },
  flagShape: { position: "absolute", width: 30, height: 21, top: 9, right: -15, backgroundColor: colors.lime, opacity: 0.88, borderTopRightRadius: 3, borderBottomRightRadius: 14, transform: [{ skewY: "-12deg" }] },
  holeShadow: { height: 7, width: 48, borderRadius: 24, backgroundColor: "rgba(0,0,0,0.28)" },
  sectionHeading: { marginTop: 25, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: colors.ink, fontFamily: "sans-bold", fontSize: 17, letterSpacing: -0.3 },
  seeAll: { flexDirection: "row", alignItems: "center", gap: 1 },
  seeAllText: { color: "#6e7c6d", fontFamily: "sans-bold", fontSize: 9, letterSpacing: 1 },
  statsCard: { flexDirection: "row", alignItems: "center", borderRadius: 22, backgroundColor: colors.white, paddingVertical: 17, paddingHorizontal: 6, borderWidth: 1, borderColor: "#e8ede4" },
  statBlock: { flex: 1, alignItems: "center" },
  statIconCircle: { width: 33, height: 33, borderRadius: 12, backgroundColor: "#e4ecd6", alignItems: "center", justifyContent: "center", marginBottom: 7 },
  statIconAlt: { backgroundColor: "#e8eee3" },
  statIconThird: { backgroundColor: "#eff0d9" },
  statValue: { color: colors.ink, fontFamily: "sans-extrabold", fontSize: 20, letterSpacing: -0.5 },
  statLabel: { color: "#8a9588", fontFamily: "sans-bold", fontSize: 8, letterSpacing: 0.6, marginTop: 4 },
  statDivider: { height: 53, width: 1, backgroundColor: "#edf0e9" },
  sectionCaption: { color: "#899489", fontFamily: "sans-bold", fontSize: 8, letterSpacing: 1 },
  actionCard: { borderRadius: 21, backgroundColor: colors.white, paddingHorizontal: 15, borderWidth: 1, borderColor: "#e8ede4" },
  quickAction: { minHeight: 62, flexDirection: "row", alignItems: "center", gap: 11 },
  quickIcon: { width: 36, height: 36, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  quickLabel: { flex: 1, color: colors.ink, fontFamily: "sans-semibold", fontSize: 13 },
  actionSeparator: { height: 1, backgroundColor: "#edf0e9", marginLeft: 47 },
  tipCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 15, marginTop: 19, backgroundColor: "#e5ecd9", borderRadius: 20 },
  tipIcon: { width: 39, height: 39, borderRadius: 14, backgroundColor: "#d5e0c3", alignItems: "center", justifyContent: "center" },
  tipCopy: { flex: 1 },
  tipEyebrow: { color: "#7c896d", fontFamily: "sans-bold", fontSize: 8, letterSpacing: 1.1 },
  tipTitle: { color: colors.ink, fontFamily: "sans-bold", fontSize: 12, marginTop: 4 },
  tipBody: { color: "#6f7c70", fontFamily: "sans-medium", fontSize: 10, lineHeight: 15, marginTop: 3 },
  footerNote: { color: "#9aa397", textAlign: "center", fontFamily: "sans-bold", fontSize: 8, letterSpacing: 2.1, marginTop: 25 },
});
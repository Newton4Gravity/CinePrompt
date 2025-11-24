import React from "react";
import { View, StyleSheet, Image } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export function HeaderTitle() {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/icon.png")}
        style={styles.icon}
        resizeMode="contain"
      />
      <ThemedText style={[styles.title, { color: colors.text }]}>
        CinePrompt Pro
      </ThemedText>
      <View style={[styles.versionBadge, { backgroundColor: colors.accent }]}>
        <ThemedText style={styles.versionText}>v1.0</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  icon: {
    width: 28,
    height: 28,
    marginRight: Spacing.sm,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  versionBadge: {
    marginLeft: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  versionText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#ffffff",
  },
});

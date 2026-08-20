import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, gradients, radius, spacing, typography } from "@/theme";
import { SearchBar, Card, Button } from "@/components";
import { CollectionCard } from "@/components/PlantCard";
import { COLLECTIONS, DIAGNOSE_HISTORY } from "@/data/mock";

export default function GardenScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<"garden" | "history">("garden");
  const [showPromo, setShowPromo] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient colors={gradients.header} style={{ paddingTop: insets.top + spacing.sm }}>
        <View style={styles.tabRow}>
          <TouchableOpacity onPress={() => setTab("garden")} style={styles.tabItem}>
            <Text style={[typography.h3, { color: colors.white, opacity: tab === "garden" ? 1 : 0.65 }]}>
              My Garden
            </Text>
            {tab === "garden" && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setTab("history")} style={styles.tabItem}>
            <Text style={[typography.h3, { color: colors.white, opacity: tab === "history" ? 1 : 0.65 }]}>
              Snap History
            </Text>
            {tab === "history" && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {tab === "garden" ? (
        <FlatList
          data={COLLECTIONS}
          keyExtractor={(c) => c.id}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}
          ListHeaderComponent={
            <>
              <View style={styles.toolsRow}>
                <SearchBar
                  editable={false}
                  onPress={() => router.push("/modals/choose-plants")}
                  style={{ flex: 1 }}
                />
                <TouchableOpacity style={styles.roundBtn} onPress={() => router.push("/reminders")}>
                  <Ionicons name="alarm-outline" size={20} color={colors.textPrimary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.roundBtn} onPress={() => router.push("/modals/sort-by")}>
                  <Ionicons name="swap-vertical-outline" size={20} color={colors.textPrimary} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.roundBtn}
                  onPress={() => router.push("/modals/create-collection")}
                >
                  <Ionicons name="folder-open-outline" size={20} color={colors.textPrimary} />
                </TouchableOpacity>
              </View>

              {showPromo && (
                <Card style={styles.promoCard}>
                  <TouchableOpacity style={styles.closeBtn} onPress={() => setShowPromo(false)} hitSlop={8}>
                    <Ionicons name="close" size={18} color={colors.textTertiary} />
                  </TouchableOpacity>
                  <View style={styles.finderBadge}>
                    <Ionicons name="thumbs-up" size={20} color={colors.white} />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <Text style={[typography.h4, { color: colors.primaryDarker }]}>Plant Finder</Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                      Choose the perfect plants for you!
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => router.push("/plant-finder")} hitSlop={8}>
                    <Ionicons name="arrow-forward" size={20} color={colors.primaryDarker} />
                  </TouchableOpacity>
                </Card>
              )}
            </>
          }
          renderItem={({ item }) => (
            <CollectionCard
              name={item.name}
              count={item.plantIds.length}
              images={item.coverImages}
              reminderSummary={item.reminderSummary}
              onPress={() => router.push(`/garden/${item.id}` as any)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Ionicons name="leaf-outline" size={48} color={colors.disabled} />
              <Text style={[typography.body, { color: colors.textTertiary, marginTop: spacing.md }]}>
                Your garden is empty
              </Text>
              <Button
                label="Add Plants"
                onPress={() => router.push("/modals/choose-plants")}
                style={{ marginTop: spacing.lg, width: 180 }}
                fullWidth={false}
              />
            </View>
          }
        />
      ) : (
        <FlatList
          data={DIAGNOSE_HISTORY}
          keyExtractor={(d) => d.id}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}
          ListHeaderComponent={
            <SearchBar editable={false} style={{ marginBottom: spacing.lg }} />
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.historyRow} activeOpacity={0.8}>
              <Image source={{ uri: item.plantImage }} style={styles.historyImg} contentFit="cover" />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={typography.h4}>{item.diseaseName}</Text>
                <Text style={[typography.caption, { color: colors.textTertiary, marginTop: 4 }]}>
                  {item.date} · {item.severity}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabRow: { flexDirection: "row", paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  tabItem: { marginRight: spacing.xl },
  tabUnderline: { height: 3, width: 28, backgroundColor: colors.accentYellow, borderRadius: 2, marginTop: 6 },
  toolsRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.lg },
  roundBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.sm,
  },
  promoCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  closeBtn: { position: "absolute", top: 10, right: 10, zIndex: 1 },
  finderBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyWrap: { alignItems: "center", paddingTop: 80 },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  historyImg: { width: 56, height: 56, borderRadius: radius.md },
});

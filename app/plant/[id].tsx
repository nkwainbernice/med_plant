import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, Card, Tag } from "@/components";
import { getPlantById } from "@/data/mock";

const { width } = Dimensions.get("window");

type TabKey = "basic" | "care" | "culture";

export default function PlantDetailScreen() {
  const { id, scanImage } = useLocalSearchParams<{ id: string; scanImage?: string }>();
  const plant = getPlantById(id);
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>("basic");

  if (!plant) {
    return (
      <View style={styles.notFound}>
        <Text style={typography.body}>Plant not found.</Text>
      </View>
    );
  }

  const gallery = scanImage ? [scanImage] : plant.images && plant.images.length > 0 ? plant.images : [plant.image];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Gallery */}
        <View style={styles.gallery}>
          <Image source={{ uri: gallery[0] }} style={styles.mainImg} contentFit="cover" />
          <View style={styles.sideCol}>
            {gallery[1] && (
              <Image source={{ uri: gallery[1] }} style={styles.sideImg} contentFit="cover" />
            )}
            <View style={{ marginTop: 3 }}>
              {gallery[2] && (
                <Image source={{ uri: gallery[2] }} style={styles.sideImgSm} contentFit="cover" />
              )}
              {gallery.length > 3 && (
                <View style={styles.moreOverlay}>
                  <Text style={styles.moreText}>+{gallery.length - 2}</Text>
                </View>
              )}
            </View>
          </View>
          <TouchableOpacity
            style={[styles.backBtn, { top: insets.top + spacing.sm }]}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={typography.h2}>
                {plant.commonName}
                <Text style={{ color: colors.textTertiary, fontWeight: "400" }}>, a species of</Text>
              </Text>
              <Text style={[typography.h2, { color: colors.primaryDarker }]}>{plant.scientificName.split(" ")[0]}</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} hitSlop={8}>
              <Ionicons name="create-outline" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {plant.alsoKnownAs && (
            <Text style={[typography.body, { color: colors.textTertiary, marginTop: spacing.md }]}>
              Also known as:{" "}
              <Text style={{ color: colors.textPrimary, fontWeight: "600" }}>
                {plant.alsoKnownAs.join(", ")}
              </Text>
            </Text>
          )}
          {plant.cultivars && (
            <Text style={[typography.body, { color: colors.textTertiary, marginTop: spacing.sm }]}>
              Popular cultivars:{" "}
              <Text style={{ color: colors.textPrimary, fontWeight: "600" }}>
                {plant.cultivars.map((c) => `'${c}'`).join(", ")}
              </Text>
            </Text>
          )}
          <View style={styles.botanicalRow}>
            <Text style={[typography.body, { color: colors.textTertiary }]}>Botanical name: </Text>
            <Text style={[typography.body, { fontStyle: "italic", color: colors.textPrimary }]}>
              {plant.scientificName}
            </Text>
            <View style={styles.speakerBtn}>
              <Ionicons name="volume-high" size={14} color={colors.white} />
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabRow}>
            {(["basic", "care", "culture"] as TabKey[]).map((t) => (
              <TouchableOpacity key={t} onPress={() => setTab(t)} style={styles.tabBtn}>
                <Text
                  style={[
                    typography.h4,
                    { color: tab === t ? colors.primary : colors.textTertiary },
                  ]}
                >
                  {t === "basic" ? "Basic info" : t === "care" ? "Care" : "Culture"}
                </Text>
                {tab === t && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {tab === "basic" && (
          <View style={styles.body}>
            {plant.health && (
              <>
                <View style={styles.sectionTitleRow}>
                  <Ionicons name="pulse-outline" size={18} color={colors.textPrimary} />
                  <Text style={[typography.h4, { marginLeft: spacing.sm }]}>Plant Health</Text>
                </View>
                <Card style={{ flexDirection: "row", alignItems: "center", marginTop: spacing.md }}>
                  <Image source={{ uri: plant.image }} style={styles.healthThumb} contentFit="cover" />
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <Text style={typography.body}>
                      This plant looks{" "}
                      <Text style={{ color: plant.health === "healthy" ? colors.primary : colors.accentOrange, fontWeight: "700" }}>
                        {plant.health === "healthy" ? "healthy" : "stressed"}
                      </Text>
                      !
                    </Text>
                    <Button
                      label="Save to My Garden"
                      variant="outline"
                      size="sm"
                      onPress={() => {}}
                      style={{ marginTop: spacing.sm }}
                    />
                  </View>
                </Card>
              </>
            )}

            {plant.description && (
              <>
                <Text style={[typography.h4, { marginTop: spacing.xl }]}>Description</Text>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
                  {plant.description}
                </Text>
              </>
            )}

            <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.md }]}>
              Images of {plant.commonName}
            </Text>
            <View style={styles.imgGrid}>
              {gallery.map((g, i) => (
                <Image key={i} source={{ uri: g }} style={styles.imgGridItem} contentFit="cover" />
              ))}
            </View>
          </View>
        )}

        {tab === "care" && plant.care && (
          <View style={styles.body}>
            {[
              { icon: "water-outline", label: "Water", value: plant.care.water },
              { icon: "sunny-outline", label: "Sunlight", value: plant.care.sunlight },
              { icon: "thermometer-outline", label: "Temperature", value: plant.care.temperature },
              { icon: "flask-outline", label: "Fertilizer", value: plant.care.fertilizer },
              { icon: "water", label: "Humidity", value: plant.care.humidity },
            ].map((row) => (
              <Card key={row.label} style={styles.careRow}>
                <View style={styles.careIconWrap}>
                  <Ionicons name={row.icon as any} size={20} color={colors.primary} />
                </View>
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <Text style={typography.bodyMedium}>{row.label}</Text>
                  <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                    {row.value}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        )}

        {tab === "culture" && plant.culture && (
          <View style={styles.body}>
            {[
              { label: "Origin", value: plant.culture.origin },
              { label: "Family", value: plant.culture.family },
              { label: "Toxicity", value: plant.culture.toxicity },
              { label: "Bloom time", value: plant.culture.bloomTime },
            ].map((row) => (
              <View key={row.label} style={styles.cultureRow}>
                <Text style={[typography.bodyMedium, { color: colors.textSecondary, flex: 1 }]}>
                  {row.label}
                </Text>
                <Text style={[typography.bodyMedium, { flex: 2 }]}>{row.value}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom action bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.sm }]}>
        <TouchableOpacity style={styles.bottomIconBtn}>
          <Ionicons name="camera-outline" size={20} color={colors.textPrimary} />
          <Text style={typography.tiny}>New</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomIconBtn}>
          <Ionicons name="share-outline" size={20} color={colors.textPrimary} />
          <Text style={typography.tiny}>Share</Text>
        </TouchableOpacity>
        <Button label="Save to My Garden" icon="add" onPress={() => router.push("/modals/move-to-collection")} style={{ flex: 1, marginLeft: spacing.md }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  gallery: { flexDirection: "row", height: 280 },
  mainImg: { width: width * 0.62, height: "100%" },
  sideCol: { flex: 1, marginLeft: 3 },
  sideImg: { width: "100%", height: 138.5 },
  sideImgSm: { width: "100%", height: 138.5 },
  moreOverlay: {
    position: "absolute",
    bottom: 3,
    left: 0,
    right: 0,
    top: 0,
    backgroundColor: "rgba(9,26,19,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: { color: colors.white, fontWeight: "800", fontSize: 18 },
  backBtn: {
    position: "absolute",
    left: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(9,26,19,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  editBtn: { padding: 4 },
  botanicalRow: { flexDirection: "row", alignItems: "center", marginTop: spacing.md },
  speakerBtn: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.sm,
  },
  tabRow: { flexDirection: "row", marginTop: spacing.xl },
  tabBtn: { marginRight: spacing.xl, alignItems: "center" },
  tabIndicator: { height: 3, width: "100%", backgroundColor: colors.primary, borderRadius: 2, marginTop: 8 },
  divider: { height: 8, backgroundColor: colors.surfaceSunken, marginTop: spacing.md },
  sectionTitleRow: { flexDirection: "row", alignItems: "center" },
  healthThumb: { width: 56, height: 56, borderRadius: radius.md },
  imgGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  imgGridItem: { width: (width - spacing.lg * 2 - spacing.sm * 2) / 3, height: (width - spacing.lg * 2 - spacing.sm * 2) / 3, borderRadius: radius.md, marginBottom: spacing.sm },
  careRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.md },
  careIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  cultureRow: {
    flexDirection: "row",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bottomIconBtn: { alignItems: "center", marginRight: spacing.lg },
});

import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader } from "@/components";
import { PlantRow } from "@/components/PlantCard";
import { getCollectionById, getPlantById } from "@/data/mock";

export default function CollectionDetailScreen() {
  const { collection: collectionId } = useLocalSearchParams<{ collection: string }>();
  const collection = getCollectionById(collectionId);

  if (!collection) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
        <ScreenHeader title="Collection" />
        <View style={styles.notFound}>
          <Text style={typography.body}>Collection not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const plants = collection.plantIds.map((id) => getPlantById(id)).filter(Boolean) as NonNullable<
    ReturnType<typeof getPlantById>
  >[];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader
        title={collection.name}
        rightIcon="add"
        onRightPress={() => router.push("/modals/choose-plants")}
      />
      <FlatList
        data={plants}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.itemWrap}>
            <PlantRow
              plant={item}
              onPress={() => router.push(`/plant/${item.id}`)}
              right={
                <TouchableOpacity hitSlop={8}>
                  <Ionicons name="ellipsis-horizontal" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              }
            />
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => router.push("/modals/add-reminder")}
              >
                <Ionicons name="alarm-outline" size={16} color={colors.primary} />
                <Text style={[typography.caption, { color: colors.primary, marginLeft: 6 }]}>
                  Add Reminder
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="document-text-outline" size={16} color={colors.textSecondary} />
                <Text style={[typography.caption, { color: colors.textSecondary, marginLeft: 6 }]}>
                  Diary
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.notFound}>
            <Ionicons name="leaf-outline" size={40} color={colors.disabled} />
            <Text style={[typography.body, { color: colors.textTertiary, marginTop: spacing.md }]}>
              No plants in this collection yet
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  itemWrap: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
  },
  actionBtn: { flexDirection: "row", alignItems: "center" },
});

import React, { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, typography } from "@/theme";
import { Button } from "@/components";

type ScanMode = "identify" | "diagnose";

export default function ScanScreen() {
  const { mode } = useLocalSearchParams<{ mode?: ScanMode }>();
  const scanMode: ScanMode = mode === "diagnose" ? "diagnose" : "identify";
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const [captured, setCaptured] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const handleCapture = async () => {
    setCaptured(true);

    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    if (scanMode === "diagnose") {
      router.replace("/diagnose/dis1");
      return;
    }

    router.replace({
      pathname: "/plant/aloe-vera",
      params: photo?.uri ? { scanImage: photo.uri } : undefined,
    });
  };

  if (!permission) {
    return <View style={{ flex: 1, backgroundColor: colors.black }} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.permissionWrap, { paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={26} color={colors.white} />
        </TouchableOpacity>
        <Ionicons name="camera-outline" size={48} color={colors.white} />
        <Text style={[typography.h3, { color: colors.white, marginTop: spacing.lg, textAlign: "center" }]}>
          Camera access needed
        </Text>
        <Text style={[typography.body, { color: "#CFE7DC", marginTop: spacing.sm, textAlign: "center" }]}>
          LeafWise uses your camera to identify and diagnose plants.
        </Text>
        <Button label="Enable Camera" onPress={requestPermission} style={{ marginTop: spacing.xl, width: 220 }} fullWidth={false} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" />

      {/* Top controls */}
      <View style={[styles.topRow, { top: insets.top + spacing.sm }]}>
        <TouchableOpacity style={styles.roundIconBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={colors.white} />
        </TouchableOpacity>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity style={styles.roundIconBtn}>
            <Ionicons name="flash-outline" size={22} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roundIconBtn, { marginLeft: spacing.sm }]}>
            <Ionicons name="camera-reverse-outline" size={22} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Focus frame */}
      <View style={styles.frameWrap} pointerEvents="none">
        <View style={styles.frame}>
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />
        </View>
        <Text style={styles.hintText}>
          {scanMode === "diagnose" ? "Frame the affected leaf or area" : "Center the plant in the frame"}
        </Text>
      </View>

      {/* Bottom controls */}
      <View style={[styles.bottomWrap, { paddingBottom: insets.bottom + spacing.lg }]}>
        <View style={styles.modeRow}>
          <Text style={[typography.bodyMedium, { color: "rgba(255,255,255,0.6)" }]}>AR Scan</Text>
          <Text style={[typography.bodyMedium, { color: colors.primary, marginHorizontal: spacing.xl }]}>
            {scanMode === "diagnose" ? "Diagnose" : "Identify"}
          </Text>
          <Text style={[typography.bodyMedium, { color: "rgba(255,255,255,0.6)" }]}>360 Identify</Text>
        </View>
        <View style={styles.captureRow}>
          <TouchableOpacity style={styles.sideAction}>
            <Ionicons name="images-outline" size={24} color={colors.white} />
            <Text style={styles.sideActionLabel}>Photos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shutterOuter}
            onPress={handleCapture}
            disabled={captured}
          >
            <View style={[styles.shutterInner, captured && { backgroundColor: colors.primary }]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sideAction}>
            <Ionicons name="help-circle-outline" size={24} color={colors.primary} />
            <Text style={[styles.sideActionLabel, { color: colors.primary }]}>Snap Tips</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  permissionWrap: {
    flex: 1,
    backgroundColor: colors.primaryDarker,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },
  closeBtn: { position: "absolute", left: spacing.lg, top: spacing.lg },
  topRow: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  roundIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  frameWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  frame: { width: 260, height: 300 },
  corner: { position: "absolute", width: 28, height: 28, borderColor: colors.white },
  cornerTL: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 8 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 8 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 8 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 8 },
  hintText: { color: colors.white, marginTop: spacing.lg, opacity: 0.85 },
  bottomWrap: { backgroundColor: "rgba(0,0,0,0.55)", paddingTop: spacing.lg },
  modeRow: { flexDirection: "row", justifyContent: "center", marginBottom: spacing.lg },
  captureRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: spacing.xxl },
  sideAction: { alignItems: "center", width: 64 },
  sideActionLabel: { color: colors.white, fontSize: 12, marginTop: 4 },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.white },
});

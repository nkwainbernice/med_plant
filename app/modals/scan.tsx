import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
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
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const scanProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isScanning) {
      scanProgress.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(scanProgress, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(scanProgress, {
          toValue: 0,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [isScanning, scanProgress]);

  const validatePlantScan = (photo?: { uri?: string | null }) => {
    if (!photo?.uri) {
      return false;
    }

    return true;
  };

  const handleCapture = async () => {
    if (captured || isScanning) {
      return;
    }

    setCaptured(true);
    setScanError(false);
    setIsScanning(true);

    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    await new Promise((resolve) => setTimeout(resolve, 1600));

    const isPlant = validatePlantScan(photo);
    setIsScanning(false);

    if (!isPlant) {
      setCaptured(false);
      setScanError(true);
      return;
    }

    if (scanMode === "diagnose") {
      router.replace("/diagnose/dis1");
      return;
    }

    router.replace({
      pathname: "/plant/aloe-vera",
      params: photo?.uri ? { scanImage: photo.uri } : undefined,
    });
  };

  const resetScan = () => {
    setCaptured(false);
    setScanError(false);
    setIsScanning(false);
    scanProgress.setValue(0);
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

      {isScanning && (
        <View style={styles.scanOverlay} pointerEvents="none">
          <View style={styles.scanCard}>
            <Text style={styles.scanTitle}>Scanning plant...</Text>
            <Text style={styles.scanSubtitle}>Checking for plant features</Text>
            <View style={styles.scanRail}>
              <Animated.View
                style={[
                  styles.scanLine,
                  {
                    transform: [{ translateY: scanProgress.interpolate({ inputRange: [0, 1], outputRange: [0, 150] }) }],
                  },
                ]}
              />
            </View>
          </View>
        </View>
      )}

      {scanError && (
        <View style={styles.errorOverlay} pointerEvents="box-none">
          <View style={styles.errorCard}>
            <Ionicons name="alert-circle-outline" size={42} color={colors.accentBlue} />
            <Text style={styles.errorTitle}>This image does not look like a plant.</Text>
            <Text style={styles.errorText}>Please rescan with a clear photo of the plant.</Text>
            <Button label="Rescan" onPress={resetScan} style={{ marginTop: spacing.lg, width: 200 }} fullWidth={false} />
          </View>
        </View>
      )}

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
            disabled={captured || isScanning}
          >
            <View style={[styles.shutterInner, (captured || isScanning) && { backgroundColor: colors.primary }]} />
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
  scanOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3, 18, 28, 0.48)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  scanCard: {
    width: 280,
    padding: spacing.lg,
    borderRadius: 20,
    backgroundColor: "rgba(10, 27, 37, 0.8)",
    borderWidth: 1,
    borderColor: "rgba(97, 186, 255, 0.6)",
    alignItems: "center",
  },
  scanTitle: {
    color: colors.white,
    fontSize: 22,
    fontWeight: "700",
  },
  scanSubtitle: {
    color: "rgba(255,255,255,0.75)",
    marginTop: 6,
    fontSize: 13,
  },
  scanRail: {
    width: 220,
    height: 170,
    marginTop: spacing.md,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(117, 188, 255, 0.45)",
    overflow: "hidden",
  },
  scanLine: {
    width: "100%",
    height: 18,
    borderRadius: 10,
    backgroundColor: colors.accentBlue,
    shadowColor: colors.accentBlue,
    shadowOpacity: 0.8,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  errorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 15, 25, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 6,
    paddingHorizontal: spacing.lg,
  },
  errorCard: {
    width: "100%",
    maxWidth: 330,
    padding: spacing.xl,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.96)",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  errorTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: spacing.md,
  },
  errorText: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: "center",
    lineHeight: 20,
  },
});

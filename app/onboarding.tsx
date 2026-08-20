import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

type Slide = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  image: any;
};

const slides: Slide[] = [
  {
    id: "1",
    title: "Identify plants",
    description:
      "Take a clear photo of a leaf and let MedLeaf help identify the plant.",
    icon: "scan-outline",
    image: require("../assets/images/splash-background.jpg"),
  },
  {
    id: "2",
    title: "Learn about nature",
    description:
      "Explore botanical information, properties and traditional medicinal uses.",
    icon: "leaf-outline",
    image: require("../assets/images/onboarding1 (1).jpg"),
  },
  {
    id: "3",
    title: "Build your plant library",
    description:
      "Save your discoveries and come back to them whenever you want.",
    icon: "bookmark-outline",
    image: require("../assets/images/onboarding1 (2).jpg"),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = Math.min(currentIndex + 1, slides.length - 1);
      listRef.current?.scrollToOffset({
        offset: nextIndex * width,
        animated: true,
      });

      setCurrentIndex(nextIndex);
      return;
    }

    router.replace("/(auth)/signup");
  };

  const skipOnboarding = () => {
    router.replace("/(auth)/signup");
  };

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );

    setCurrentIndex(index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={styles.imageWrapper}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="cover"
              />

              <LinearGradient
                colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.22)"]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
            </View>

            <View style={styles.content}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name={item.icon}
                  size={28}
                  color="#2E7D32"
                />
              </View>

              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text style={styles.description}>
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />

      <View style={styles.bottomContainer}>
        <View style={styles.pagination}>
          {slides.map((slide, index) => (
            <View
              key={slide.id}
              style={[
                styles.dot,
                index === currentIndex && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <Pressable onPress={skipOnboarding}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.nextButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={goToNext}
          >
            <Text style={styles.nextText}>
              {currentIndex === slides.length - 1
                ? "Get Started"
                : "Next"}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={19}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  slide: {
    width,
    flex: 1,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageWrapper: {
    width: "100%",
    height: width * 0.62,
    borderRadius: 18,
    overflow: "hidden",
    alignSelf: "center",
    marginTop: 12,
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },

  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 28,
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    color: "#172018",
    marginBottom: 14,
  },

  description: {
    fontSize: 16,
    lineHeight: 25,
    color: "#6B746A",
    maxWidth: 340,
  },

  bottomContainer: {
    paddingHorizontal: 28,
    paddingBottom: 18,
  },

  pagination: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D5DDD3",
    marginRight: 7,
  },

  activeDot: {
    width: 26,
    backgroundColor: "#2E7D32",
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  skipText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B746A",
  },

  nextButton: {
    height: 54,
    paddingHorizontal: 22,
    borderRadius: 17,
    backgroundColor: "#2E7D32",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  nextText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});


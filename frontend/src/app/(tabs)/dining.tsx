import { useCallback, useEffect, useState } from "react";
import { Text, View, Image, TextInput, Pressable, ScrollView, Keyboard, TouchableWithoutFeedback, ActivityIndicator, ImageSourcePropType, } from "react-native";
import { globalStyles } from "../../../styles/global";
import { router } from "expo-router/build/global-state/router";
import { getDiningLocations, DiningLocation } from "@/services/api";

const getLocalImage = (name: string): ImageSourcePropType => {
  const location = name.toLocaleLowerCase();

  if (location.includes("chick")) {
    return require("../../../assets/images/ChickFila-Logo.png");
  }

  if (location.includes("stingers")) {
    return require("../../../assets/images/DiningHall-Image.jpg");
  }

  if (location.includes("dunkin")) {
    return require("../../../assets/images/Dunkin-Logo.png");
  }

  if (location.includes("local spot")) {
    return require("../../../assets/images/LocalSpot-Logo.jpg");
  }

  if (location.includes("sushi")) {
    return require("../../../assets/images/HighRoll-Logo.png");
  }

  if (location.includes("stacks")) {
    return require("../../../assets/images/Stacks-Logo.jpg");
  }

  return require("../../../assets/images/DiningHall-Image.jpg");
};

const getImageSource = (location: DiningLocation): ImageSourcePropType => {
  const url = location.imageUrl?.trim();

  if (url && /^https?:\/\//i.test(url)) {
    return { uri: url };
  }

  return getLocalImage(location.name);
};

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
};

const getTodayHours = (hours: DiningLocation["hours"]) => {
  if (!hours) return "Hours unavailable";

  const dayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const today = dayKeys[new Date().getDay()];
  const ranges = hours[today];

  if (!ranges || ranges.length === 0) return "Closed today";

  return `Today: ${ranges
    .map(([open, close]) => `${formatTime(open)} - ${formatTime(close)}`)
    .join(", ")}`;
};

export default function DiningScreen() {

  const [locations, setLocations] = useState<DiningLocation[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDiningLocations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getDiningLocations();
      setLocations(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load dining locations."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDiningLocations();
  }, [loadDiningLocations]);

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (  
    <ScrollView>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={globalStyles.container}>
          <View style={globalStyles.logoTabsBackground}>
            <Image
              source={require("../../../assets/images/KSU-Logo.png")}
              style={globalStyles.tabsLogo}
            />
            <Text style={globalStyles.tabsTitle}>Campus Companion</Text>
            <Pressable onPress={() => router.push("/notification")}>
              <Image
                source={require("../../../assets/images/Notification-Logo.png")}
                style={globalStyles.notifyLogo}
              />
            </Pressable>
          </View>

          <View style={globalStyles.eventTitles}>
            <Text style={globalStyles.h4}>Dining</Text>
          </View>

          <View style={globalStyles.searchInput}>
            <Image
              source={require("../../../assets/images/Search-Logo.png")}
              style={globalStyles.iconLogo}
            />
            <TextInput
              style={globalStyles.input}
              autoCapitalize="words"
              placeholder="Search dining locations..."
              placeholderTextColor="black"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : error ? (
            <View>
              <Text>{error}</Text>
              <Pressable onPress={loadDiningLocations}>
                <Text>Try Again</Text>
              </Pressable>
            </View>
          ) : filteredLocations.length === 0 ? (
            <Text>No dining locations found.</Text>
          ) : (
            filteredLocations.map((location) => (
              <View key={location.id} style={globalStyles.diningCard}>
                <View>
                  <Image
                    source={getImageSource(location)}
                    style={globalStyles.diningImage}
                  />
                </View>

                <View style={globalStyles.diningInfo}>
                  <Text style={globalStyles.diningName}>
                    {location.name}
                  </Text>
                  <Text style={globalStyles.diningTime}>
                    {getTodayHours(location.hours)}
                  </Text>
                  <Text style={globalStyles.diningLocation}>
                    {location.buildingName ?? "Campus location"}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </TouchableWithoutFeedback>
    </ScrollView>
  );
}
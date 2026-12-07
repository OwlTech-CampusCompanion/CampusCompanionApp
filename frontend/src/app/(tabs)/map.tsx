import { useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { globalStyles } from "../../../styles/global";
import { router } from "expo-router/build/global-state/router";
import MapView, { Marker, Polyline } from "react-native-maps";
import {
  getShuttleRoutes,
  ShuttleRoute,
} from "../../services/api";

export default function MapScreen() {
  const [routes, setRoutes] = useState<ShuttleRoute[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [showStops, setShowStops] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadRoutes = async () => {
      try {
        const data = await getShuttleRoutes();

        if (isMounted) {
          setRoutes(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load shuttle routes.");
          console.error("Shuttle map error:", err);
        }
      }
    };

    loadRoutes();

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleRoutes = selectedRoute
    ? routes.filter((route) => route.id === selectedRoute)
    : routes;

  const getRouteCoordinates = (route: ShuttleRoute) => {
    return (route.path ?? []).map(([latitude, longitude]) => ({
      latitude,
      longitude,
    }));
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={globalStyles.container}>
        <View style={globalStyles.logoTabsBackground}>
          <Image
            source={require("../../../assets/images/KSU-Logo.png")}
            style={globalStyles.tabsLogo}
          />

          <Text style={globalStyles.tabsTitle}>Campus Map</Text>

          <Pressable onPress={() => router.push("/notification")}>
            <Image
              source={require("../../../assets/images/Notification-Logo.png")}
              style={globalStyles.notifyLogo}
            />
          </Pressable>
        </View>

        <MapView
          style={globalStyles.map}
          initialRegion={{
            latitude: 34.0382,
            longitude: -84.5832,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: 34.0382,
              longitude: -84.5832,
            }}
            title="Kennesaw State University"
          />

          {visibleRoutes.map((route) => {
            const coordinates = getRouteCoordinates(route);

            if (coordinates.length < 2) {
              return null;
            }

            return (
              <Polyline
                key={route.id}
                coordinates={coordinates}
                strokeColor={route.color || "#D6A800"}
                strokeWidth={selectedRoute === route.id ? 6 : 4}
              />
            );
          })}

          {showStops &&
            visibleRoutes.flatMap((route) =>
              route.stops.map((stop) => (
                <Marker
                  key={`${route.id}-${stop.id}`}
                  coordinate={{
                    latitude: stop.latitude,
                    longitude: stop.longitude,
                  }}
                  title={stop.name}
                  description={route.name}
                  pinColor={route.color || "#D6A800"}
                />
              ))
            )}
        </MapView>

        <View>
          <View style={globalStyles.searchInput}>
            <Image
              source={require("../../../assets/images/Search-Logo.png")}
              style={globalStyles.iconLogo}
            />

            <TextInput
              style={globalStyles.input}
              autoCapitalize="words"
              placeholder="Search campus..."
              placeholderTextColor="black"
            />
          </View>

          <View style={globalStyles.mapButtons}>
            <Pressable
              style={globalStyles.mapPress}
              onPress={() => setSelectedRoute(null)}
            >
              <Text style={globalStyles.mapStopsText}>All</Text>
            </Pressable>

            <Pressable
              style={globalStyles.mapPress}
              onPress={() => setSelectedRoute(null)}
            >
              <Text style={globalStyles.mapStopsText}>Building</Text>
            </Pressable>

            <Pressable
              style={globalStyles.mapPress}
              onPress={() => setSelectedRoute(null)}
            >
              <Text style={globalStyles.mapStopsText}>Dining</Text>
            </Pressable>

            <Pressable
                style={globalStyles.mapPress}
                onPress={() => setShowStops((current) => !current)}
            >
                <Text
                    style={{
                        width: 90,
                        textAlign: "center",
                        textAlignVertical: "center",
                        fontSize: 14,
                        fontWeight: "bold",
                        color: "white",
                        includeFontPadding: false,
                    }}
                >
                    {showStops ? "Hide Stops" : "Show Stops"}
                </Text>
            </Pressable>
          </View>

          <View style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
            <Text style={{ fontWeight: "bold", marginBottom: 6 }}>
              Shuttle Routes
            </Text>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {routes.map((route) => (
                <Pressable
                  key={route.id}
                  onPress={() =>
                    setSelectedRoute((current) =>
                      current === route.id ? null : route.id
                    )
                  }
                  style={{
                    backgroundColor:
                      selectedRoute === route.id
                        ? route.color || "#D6A800"
                        : "#EEEEEE",
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 8,
                  }}
                >
                  <Text
                    style={{
                      color: selectedRoute === route.id ? "white" : "black",
                      fontWeight: "600",
                    }}
                  >
                    {route.name}
                  </Text>
                </Pressable>
              ))}
            </View>

            {error ? (
              <Text style={{ color: "red", marginTop: 6 }}>{error}</Text>
            ) : null}
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

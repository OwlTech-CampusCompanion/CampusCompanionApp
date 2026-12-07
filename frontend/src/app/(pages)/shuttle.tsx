import { useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  Pressable,
  ScrollView,
} from "react-native";

import { globalStyles } from "../../../styles/global";
import {
  getShuttleRoutes,
  ShuttleRoute,
} from "@/services/api";

// Convert backend time (07:30) into 7:30 AM
const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return time;
  }

  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
};

// Get the current day's schedule
const getTodayHours = (hours: ShuttleRoute["hours"]) => {
  const dayKeys = [
    "sun",
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
    "sat",
  ];

  const today = dayKeys[new Date().getDay()];

  const entry = Object.entries(hours ?? {}).find(
    ([day]) => day.toLowerCase().slice(0, 3) === today
  );

  return entry?.[1] ?? [];
};

// Format all operating hours for expanded cards
const formatOperatingHours = (hours: ShuttleRoute["hours"]) => {
  if (!hours || Object.keys(hours).length === 0) {
    return "Schedule unavailable";
  }

  const dayOrder = [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
    "sat",
    "sun",
  ];

  const dayNames: Record<string, string> = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  return Object.entries(hours)
    .sort(
      ([a], [b]) =>
        dayOrder.indexOf(a.toLowerCase().slice(0, 3)) -
        dayOrder.indexOf(b.toLowerCase().slice(0, 3))
    )
    .map(([day, times]) => {
      const dayKey = day.toLowerCase().slice(0, 3);
      const dayName = dayNames[dayKey] ?? day;

      if (!times || times.length === 0) {
        return `${dayName}: Closed`;
      }

      const formattedTimes = times
        .map(
          ([start, end]) =>
            `${formatTime(start)} - ${formatTime(end)}`
        )
        .join(", ");

      return `${dayName}: ${formattedTimes}`;
    })
    .join("\n");
};

// Determine whether a route is operating right now
const getOperatingStatus = (hours: ShuttleRoute["hours"]) => {
  const todayHours = getTodayHours(hours);

  if (!todayHours || todayHours.length === 0) {
    return "Not operating today";
  }

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const schedules = todayHours
    .map(([start, end]) => {
      const [startHour, startMinute] = start.split(":").map(Number);
      const [endHour, endMinute] = end.split(":").map(Number);

      return {
        start: startHour * 60 + startMinute,
        end: endHour * 60 + endMinute,
        startText: start,
      };
    })
    .filter(
      (schedule) =>
        Number.isFinite(schedule.start) &&
        Number.isFinite(schedule.end)
    )
    .sort((a, b) => a.start - b.start);

  const operating = schedules.some(
    (schedule) =>
      currentMinutes >= schedule.start &&
      currentMinutes < schedule.end
  );

  if (operating) {
    return "Currently operating";
  }

  const upcoming = schedules.find(
    (schedule) => currentMinutes < schedule.start
  );

  if (upcoming) {
    return `Starts at ${formatTime(upcoming.startText)}`;
  }

  return "Service ended for today";
};

export default function ShuttleScreen() {
  const [routes, setRoutes] = useState<ShuttleRoute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [expandedRoute, setExpandedRoute] = useState<string | null>(null);

  // Load shuttle routes from backend
  useEffect(() => {
    let isMounted = true;

    const fetchRoutes = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getShuttleRoutes();

        if (isMounted) {
          setRoutes(data);
        }
      } catch (err) {
        console.error("Failed to load shuttle routes:", err);

        if (isMounted) {
          setError("Unable to load shuttle routes.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchRoutes();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ScrollView>
      <View style={globalStyles.container}>

        {/* Shuttle Header */}
        <View style={globalStyles.shuttleTitles}>
          <Text style={globalStyles.h4}>
            Shuttle
          </Text>
        </View>

        {/* Shuttle Navigation */}
        <View style={globalStyles.shuttlePressable}>
          <Pressable style={globalStyles.shuttlePress}>
            <Text style={globalStyles.shuttleText}>
              Routes
            </Text>
          </Pressable>

          <Pressable style={globalStyles.shuttlePress}>
            <Text style={globalStyles.shuttleText}>
              Live Tracking
            </Text>
          </Pressable>
        </View>

        {/* Shuttle Routes */}
        <View style={globalStyles.shuttleTabs}>

          {loading ? (
            <Text>Loading shuttle routes...</Text>
          ) : error ? (
            <Text>{error}</Text>
          ) : routes.length === 0 ? (
            <Text>No shuttle routes available.</Text>
          ) : (
            routes.map((route) => {
              const isExpanded = expandedRoute === route.id;

              const sortedStops = [...(route.stops ?? [])].sort(
                (a, b) => a.order - b.order
              );

              return (
                <View key={route.id}>

                  {/* Main Route Card */}
                  <Pressable
                    style={globalStyles.shuttleCard}
                    onPress={() =>
                      setExpandedRoute(
                        isExpanded ? null : route.id
                      )
                    }
                  >
                    <Image
                      source={require("../../../assets/images/Bus-Logo.png")}
                      style={globalStyles.shuttleImage}
                    />

                    <View style={globalStyles.shuttleInfo}>
                      <Text style={globalStyles.shuttleName}>
                        {route.name}
                      </Text>

                      <Text style={globalStyles.shuttleDate}>
                        {sortedStops.length} Stops
                      </Text>

                      <Text
                        style={[
                          globalStyles.shuttleTime,
                          getOperatingStatus(route.hours) ===
                            "Currently operating"
                            ? { color: "#65D98A" }
                            : { color: "#D0D0D0" },
                        ]}
                      >
                        {getOperatingStatus(route.hours)}
                      </Text>
                    </View>

                    <View style={globalStyles.liveTime}>
                      <Text style={globalStyles.liveText}>
                        {isExpanded ? "⌃" : "⌄"}
                      </Text>
                    </View>
                  </Pressable>

                  {/* Expanded Route Information */}
                  {isExpanded && (
                    <View style={globalStyles.shuttleExpanded}>

                      {/* Operating Hours */}
                      <Text
                        style={globalStyles.shuttleExpandedTitle}
                      >
                        Operating Hours
                      </Text>

                      <Text
                        style={globalStyles.shuttleExpandedText}
                      >
                        {formatOperatingHours(route.hours)}
                      </Text>

                      {/* Bus Stops */}
                      <Text
                        style={globalStyles.shuttleExpandedTitle}
                      >
                        Bus Stops
                      </Text>

                      {sortedStops.length > 0 ? (
                        sortedStops.map((stop, index) => (
                          <View
                            key={stop.id}
                            style={globalStyles.shuttleStop}
                          >
                            <Text
                              style={globalStyles.shuttleStopNumber}
                            >
                              {index + 1}.
                            </Text>

                            <Text
                              style={globalStyles.shuttleExpandedText}
                            >
                              {stop.name}
                            </Text>
                          </View>
                        ))
                      ) : (
                        <Text
                          style={globalStyles.shuttleExpandedText}
                        >
                          No stops available.
                        </Text>
                      )}

                    </View>
                  )}
                </View>
              );
            })
          )}

          {/* Shuttle Parking */}
          <View style={globalStyles.shuttleCard}>
            <Image
              source={require("../../../assets/images/Bus-Logo.png")}
              style={globalStyles.shuttleImage}
            />

            <View style={globalStyles.shuttleInfo}>
              <Text style={globalStyles.shuttleName}>
                Shuttle Parking
              </Text>

              <Text style={globalStyles.shuttleDate}>
                Parking Information
              </Text>
            </View>
          </View>

          {/* Economy Parking */}
          <View style={globalStyles.shuttleCard}>
            <Image
              source={require("../../../assets/images/Bus-Logo.png")}
              style={globalStyles.shuttleImage}
            />

            <View style={globalStyles.shuttleInfo}>
              <Text style={globalStyles.shuttleName}>
                Economy Parking
              </Text>

              <Text style={globalStyles.shuttleDate}>
                Parking Information
              </Text>
            </View>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

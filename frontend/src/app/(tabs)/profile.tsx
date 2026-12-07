import { Text, View, Image, } from "react-native";
import { globalStyles } from "../../../styles/global";
import { router } from "expo-router/build/global-state/router";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import AnimatedButton from "../../app/components/AnimatedButton";

export default function ProfileScreen() {

  const { logout } = useAuth();
  const [isLoading, setIsLoading ] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);

    try {

      // Log the user out here
      await logout();
      router.replace("/");
    } catch (error) {

      console.error("Logout failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const { user } = useAuth();

  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.profileBackground}>
        <View style={globalStyles.profileImage}>
          
        </View>
        <Text style={globalStyles.h4}>{user?.fullName ?? "Student"}</Text>
        <Text style={globalStyles.h3}>KSU Student</Text>
        <Text style={globalStyles.h3}>{user?.email ?? "No email available"}</Text>
      </View>
      <View style={globalStyles.profileTabs}>
        <AnimatedButton
          onPress={() => router.push("/savedEvents")}
          style={globalStyles.profileTab}
        >
          <Text style={globalStyles.textTab}>Saved Events</Text>
          <Text style={globalStyles.textTab}>{">"}</Text>
        </AnimatedButton>
        <AnimatedButton
          onPress={() => router.push("/favoriteLocations")}
          style={globalStyles.profileTab}
        >
          <Text style={globalStyles.textTab}>Favorite Locations</Text>
          <Text style={globalStyles.textTab}>{">"}</Text>
        </AnimatedButton>
        <AnimatedButton
          onPress={() => router.push("/notification")}
          style={globalStyles.profileTab}
        >
          <Text style={globalStyles.textTab}>Notifications</Text>
          <Text style={globalStyles.textTab}>{">"}</Text>
        </AnimatedButton>
        <AnimatedButton
          onPress={() => router.push("/settings")}
          style={globalStyles.profileTab}
        >
          <Text style={globalStyles.textTab}>Settings</Text>
          <Text style={globalStyles.textTab}>{">"}</Text>
        </AnimatedButton>
      </View>
      <View>
        <AnimatedButton
          onPress={handleLogout}
          disabled={isLoading}
          style={globalStyles.logoutButton}
        >
          <Text style={globalStyles.buttonText}>
            {isLoading ? "Logging out..." : "Log Out"}
          </Text>
        </AnimatedButton>
      </View>
    </View>
  );
}
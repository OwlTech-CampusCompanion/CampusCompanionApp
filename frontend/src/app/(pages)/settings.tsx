import { Text, View, Image, Pressable, ScrollView,} from "react-native";
import { globalStyles } from "../../../styles/global";
import { router } from "expo-router/build/global-state/router";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import AnimatedButton from "../../app/components/AnimatedButton";

export default function SettingsScreen() {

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

    return (
        <ScrollView>
            <View style={globalStyles.container}>
                <View style={globalStyles.settingsTop}>
                    <Text style={globalStyles.h2}>
                        Settings
                    </Text>
                </View>
                <View style={globalStyles.settingsHolder}>
                    <Text style={globalStyles.h4}>
                        PREFERENCES
                    </Text>
                </View>
                <View style={globalStyles.settingsTabs}>
                    <AnimatedButton
                        onPress={() => router.push("/notification")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>Push Notifications</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                    <AnimatedButton
                        onPress={() => router.push("/appearance")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>Appearance</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                    <View style={globalStyles.settingsHolder}>
                        <Text style={globalStyles.h4}>
                            ACCOUNT
                        </Text>
                    </View>
                    <AnimatedButton
                        onPress={() => router.push("/profile")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>Edit Profile</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                    <AnimatedButton
                        onPress={() => router.push("/change-password")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>Change Password</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                    <View style={globalStyles.settingsHolder}>
                        <Text style={globalStyles.h4}>
                            ABOUT
                        </Text>
                    </View>
                    <AnimatedButton
                        onPress={() => router.push("/privacy-policy")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>Privacy Policy</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                    <AnimatedButton
                        onPress={() => router.push("/about")}
                        style={globalStyles.settingsTab}
                    >
                    <Text style={globalStyles.settingsText}>About Campus Companion</Text>
                    <Text style={globalStyles.settingsText}>{">"}</Text>
                    </AnimatedButton>
                </View>
                <AnimatedButton
                    onPress={handleLogout}
                    disabled={isLoading}
                    style={globalStyles.logoutButton}
                >
                    <Text style={globalStyles.buttonText}>{isLoading ? "Logging out..." : "Log Out"}</Text>
                </AnimatedButton>
            </View>
        </ScrollView>
    );
}
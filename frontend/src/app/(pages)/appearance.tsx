import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { globalStyles } from "../../../styles/global";

export default function AppearanceScreen() {
  const router = useRouter();
  const [selectedTheme, setSelectedTheme] = useState("light");

  const themes = [
    {
      id: "light",
      title: "Light",
      description: "Use the light appearance",
      icon: "sunny-outline" as const,
      available: true,
    },
    {
      id: "dark",
      title: "Dark",
      description: "Use the dark appearance",
      icon: "moon-outline" as const,
      available: false,
    },
    {
      id: "system",
      title: "System Default",
      description: "Match your device settings",
      icon: "phone-portrait-outline" as const,
      available: false,
    },
  ];

  return (
    <SafeAreaView style={globalStyles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={globalStyles.aboutHeader}>
        <TouchableOpacity
          style={globalStyles.aboutBackButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={globalStyles.aboutHeaderTitle}>Appearance</Text>

        <View style={globalStyles.aboutHeaderSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={globalStyles.appearanceScrollContent}
      >
        <View style={globalStyles.appearanceHero}>
          <View style={globalStyles.appearanceHeroIcon}>
            <Ionicons name="color-palette-outline" size={30} color="#C69214" />
          </View>

          <Text style={globalStyles.appearanceHeroTitle}>
            Customize Your Experience
          </Text>

          <Text style={globalStyles.appearanceHeroDescription}>
            Personalize how Campus Companion looks on your device.
          </Text>
        </View>

        <View style={globalStyles.appearanceSection}>
          <Text style={globalStyles.appearanceSectionTitle}>THEME</Text>

          <View style={globalStyles.appearanceCard}>
            {themes.map((theme, index) => {
              const isSelected = selectedTheme === theme.id;

              return (
                <React.Fragment key={theme.id}>
                  <TouchableOpacity
                    style={[
                      globalStyles.appearanceThemeOption,
                      !theme.available &&
                        globalStyles.appearanceUnavailable,
                    ]}
                    activeOpacity={theme.available ? 0.7 : 1}
                    disabled={!theme.available}
                    onPress={() => setSelectedTheme(theme.id)}
                  >
                    <View style={globalStyles.appearanceThemeIcon}>
                      <Ionicons
                        name={theme.icon}
                        size={22}
                        color="#222"
                      />
                    </View>

                    <View style={globalStyles.appearanceThemeInfo}>
                      <Text style={globalStyles.appearanceThemeTitle}>
                        {theme.title}
                      </Text>
                      <Text style={globalStyles.appearanceThemeDescription}>
                        {theme.description}
                      </Text>
                    </View>

                    {theme.available ? (
                      <Ionicons
                        name={
                          isSelected
                            ? "checkmark-circle"
                            : "ellipse-outline"
                        }
                        size={23}
                        color={isSelected ? "#C69214" : "#999"}
                      />
                    ) : (
                      <View style={globalStyles.appearanceComingSoonBadge}>
                        <Text
                          style={globalStyles.appearanceComingSoonText}
                        >
                          Soon
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>

                  {index !== themes.length - 1 && (
                    <View style={globalStyles.appearanceDivider} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>

        <View style={globalStyles.appearanceSection}>
          <Text style={globalStyles.appearanceSectionTitle}>
            PERSONALIZATION
          </Text>

          <View style={globalStyles.appearanceCard}>
            <View style={globalStyles.appearanceFeatureOption}>
              <View style={globalStyles.appearanceFeatureIcon}>
                <Ionicons name="color-fill-outline" size={22} color="#222" />
              </View>

              <View style={globalStyles.appearanceThemeInfo}>
                <Text style={globalStyles.appearanceThemeTitle}>
                  Accent Color
                </Text>
                <Text style={globalStyles.appearanceThemeDescription}>
                  Customize the app's highlight colors.
                </Text>
              </View>

              <View style={globalStyles.appearanceComingSoonBadge}>
                <Text style={globalStyles.appearanceComingSoonText}>
                  Soon
                </Text>
              </View>
            </View>

            <View style={globalStyles.appearanceDivider} />

            <View style={globalStyles.appearanceFeatureOption}>
              <View style={globalStyles.appearanceFeatureIcon}>
                <Ionicons name="text-outline" size={22} color="#222" />
              </View>

              <View style={globalStyles.appearanceThemeInfo}>
                <Text style={globalStyles.appearanceThemeTitle}>
                  Text Size
                </Text>
                <Text style={globalStyles.appearanceThemeDescription}>
                  Adjust text size throughout the app.
                </Text>
              </View>

              <View style={globalStyles.appearanceComingSoonBadge}>
                <Text style={globalStyles.appearanceComingSoonText}>
                  Soon
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={globalStyles.appearanceNotice}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#C69214"
          />

          <View style={globalStyles.appearanceNoticeContent}>
            <Text style={globalStyles.appearanceNoticeTitle}>
              More customization is on the way!
            </Text>
            <Text style={globalStyles.appearanceNoticeText}>
              We're working on additional appearance settings to give you
              more control over your Campus Companion experience.
            </Text>
          </View>
        </View>

        <Text style={globalStyles.appearanceFooter}>
          Campus Companion • Appearance Settings
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

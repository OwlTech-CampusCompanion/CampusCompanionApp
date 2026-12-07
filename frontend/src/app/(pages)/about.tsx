import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { globalStyles } from "../../../styles/global";

const aboutSections = [
  {
    number: "01",
    icon: "compass-outline",
    title: "Our Purpose",
    content:
      "Campus Companion is a mobile application designed to make campus life easier for students. Our goal is to bring useful campus resources and information together in one convenient application.",
  },
  {
    number: "02",
    icon: "map-outline",
    title: "Campus Navigation",
    content:
      "Explore campus locations and use map-based features to help find buildings, destinations, and other useful places around campus.",
  },
  {
    number: "03",
    icon: "calendar-outline",
    title: "Events & Activities",
    content:
      "Discover campus events and activities. Users can explore available events and save events they are interested in attending.",
  },
  {
    number: "04",
    icon: "restaurant-outline",
    title: "Campus Dining",
    content:
      "Explore campus dining options and view information about available dining locations.",
  },
  {
    number: "05",
    icon: "bus-outline",
    title: "Shuttle Information",
    content:
      "Access shuttle-related information to help students navigate transportation options around campus.",
  },
  {
    number: "06",
    icon: "bookmark-outline",
    title: "Personalized Experience",
    content:
      "Campus Companion provides features such as favorite locations, saved events, quick access, and user profiles to help students organize the information they use most.",
  },
];

const technologies = [
  {
    icon: "logo-react",
    name: "React Native & Expo",
    description: "Mobile application development",
  },
  {
    icon: "code-slash-outline",
    name: "TypeScript",
    description: "Application development language",
  },
  {
    icon: "server-outline",
    name: "Spring Boot",
    description: "Backend and REST API",
  },
  {
    icon: "server-outline",
    name: "PostgreSQL",
    description: "Database management",
  },
];

export default function AboutScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={globalStyles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={globalStyles.aboutHeader}>
        <Pressable
          style={globalStyles.aboutBackButton}
          onPress={() => router.back()}
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={23} color="#222222" />
        </Pressable>

        <Text style={globalStyles.aboutHeaderTitle}>
          About Campus Companion
        </Text>

        <View style={globalStyles.aboutHeaderSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={globalStyles.aboutScrollContent}
      >
        {/* Hero */}
        <View style={globalStyles.aboutHero}>
          <View style={globalStyles.aboutHeroIcon}>
            <Ionicons
              name="school-outline"
              size={42}
              color="#C69B19"
            />
          </View>

          <Text style={globalStyles.aboutHeroTitle}>
            Campus Companion
          </Text>

          <Text style={globalStyles.aboutHeroSubtitle}>
            Your campus, all in one place.
          </Text>

          <View style={globalStyles.aboutTeamBadge}>
            <Ionicons
              name="people-outline"
              size={15}
              color="#8A6A13"
            />
            <Text style={globalStyles.aboutTeamBadgeText}>
              Developed by OwlTech
            </Text>
          </View>
        </View>

        {/* Introduction */}
        <View style={globalStyles.aboutIntroCard}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color="#C69B19"
          />

          <Text style={globalStyles.aboutIntroText}>
            Campus Companion brings campus resources, navigation,
            events, dining, and useful student features together
            in one application.
          </Text>
        </View>

        {/* Features */}
        <Text style={globalStyles.aboutSectionHeading}>
          What You Can Do
        </Text>

        {aboutSections.map((section) => (
          <View
            key={section.number}
            style={globalStyles.aboutSectionCard}
          >
            <View style={globalStyles.aboutSectionHeader}>
              <View style={globalStyles.aboutSectionIcon}>
                <Ionicons
                  name={section.icon as any}
                  size={22}
                  color="#B58A12"
                />
              </View>

              <View style={globalStyles.aboutSectionHeadingText}>
                <Text style={globalStyles.aboutSectionNumber}>
                  FEATURE {section.number}
                </Text>

                <Text style={globalStyles.aboutSectionTitle}>
                  {section.title}
                </Text>
              </View>
            </View>

            <Text style={globalStyles.aboutSectionContent}>
              {section.content}
            </Text>
          </View>
        ))}

        {/* Technology */}
        <Text style={globalStyles.aboutSectionHeading}>
          Built With
        </Text>

        <View style={globalStyles.aboutSectionCard}>
          {technologies.map((technology, index) => (
            <View
              key={technology.name}
              style={globalStyles.aboutTechnologyRow}
            >
              <View style={globalStyles.aboutTechnologyIcon}>
                <Ionicons
                  name={technology.icon as any}
                  size={22}
                  color="#B58A12"
                />
              </View>

              <View style={globalStyles.aboutTechnologyInfo}>
                <Text style={globalStyles.aboutTechnologyName}>
                  {technology.name}
                </Text>

                <Text style={globalStyles.aboutTechnologyDescription}>
                  {technology.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Development Team */}
        <View style={globalStyles.aboutClosingCard}>
          <Ionicons
            name="code-working-outline"
            size={32}
            color="#C69B19"
          />

          <Text style={globalStyles.aboutClosingTitle}>
            OwlTech Development Team
          </Text>

          <Text style={globalStyles.aboutClosingText}>
            Campus Companion is developed as a student project
            focused on making campus information and resources
            more accessible.
          </Text>
        </View>

        <Text style={globalStyles.aboutFooter}>
          Campus Companion{"\n"}
          OwlTech Development Team
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

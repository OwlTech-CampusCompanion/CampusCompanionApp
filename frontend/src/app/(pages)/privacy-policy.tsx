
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

type PrivacySection = {
    number: string;
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    content: string;
    bullets?: string[];
    footer?: string;
};

const privacySections: PrivacySection[] = [
    {
        number: "01",
        icon: "information-circle-outline",
        title: "Introduction",
        content:
            "Campus Companion is a mobile application designed to help students navigate campus resources, discover university events, explore dining options, and access useful campus information.\n\nWe respect your privacy and are committed to protecting the personal information you provide while using Campus Companion. This Privacy Policy explains what information we collect, how we use it, and how we protect it.",
    },
    {
        number: "02",
        icon: "person-outline",
        title: "Information We Collect",
        content:
            "When using Campus Companion, we may collect the following information:",
        bullets: [
            "Account Information: Full name, student email address, and password when creating an account.",
            "Saved Information: Favorite campus locations, saved events, and other preferences associated with your account.",
            "Location Information: Device location, if permission is granted, to support campus navigation and location-based features.",
            "Usage Information: Information necessary to operate and maintain application functionality.",
        ],
        footer:
            "We only intend to collect information necessary to provide and improve the application's features.",
    },
    {
        number: "03",
        icon: "settings-outline",
        title: "How We Use Your Information",
        content:
            "Information collected through Campus Companion may be used to:",
        bullets: [
            "Create and manage student accounts.",
            "Authenticate users and maintain secure sessions.",
            "Personalize the application experience.",
            "Save favorite locations and events.",
            "Provide campus navigation and location-based functionality.",
            "Improve application performance and reliability.",
            "Respond to user questions and technical issues.",
        ],
        footer: "We do not intend to sell users' personal information.",
    },
    {
        number: "04",
        icon: "location-outline",
        title: "Location Information",
        content:
            "Campus Companion may request access to your device's location to help you navigate campus and identify nearby destinations.\n\nLocation access is dependent on the permissions granted through your device settings.\n\nUsers may disable location permissions at any time through their device settings. Certain location-based features may not function properly without this permission.",
    },
    {
        number: "05",
        icon: "shield-checkmark-outline",
        title: "Data Storage & Security",
        content:
            "Campus Companion uses a backend server and PostgreSQL database to manage application information and user accounts.\n\nWe implement security measures intended to protect personal information, including:",
        bullets: [
            "Password hashing to help prevent passwords from being stored in plain text.",
            "Authentication mechanisms to protect user accounts.",
            "Restricted access to backend resources.",
            "Security practices intended to prevent unauthorized access to stored information.",
        ],
        footer:
            "Although we take reasonable steps to protect user information, no method of electronic storage or transmission is completely secure.",
    },
    {
        number: "06",
        icon: "globe-outline",
        title: "Third-Party Services",
        content:
            "Certain Campus Companion features may rely on third-party services, including mapping and navigation providers.\n\nThese services may process information necessary to provide their functionality. Their collection and use of information are governed by their respective privacy policies.\n\nUsers should review the privacy policies of applicable third-party providers.",
    },
    {
        number: "07",
        icon: "share-social-outline",
        title: "Information Sharing",
        content:
            "Campus Companion does not intend to sell or rent users' personal information to third parties.\n\nInformation may be shared when necessary to:",
        bullets: [
            "Provide application features through integrated third-party services.",
            "Maintain and operate the application.",
            "Comply with applicable legal requirements.",
            "Protect the security and integrity of the application and its users.",
        ],
    },
    {
        number: "08",
        icon: "trash-outline",
        title: "Data Retention & Account Deletion",
        content:
            "Personal information may be retained for as long as necessary to provide application services and fulfill legitimate operational requirements.\n\nUsers who wish to request account deletion or removal of personal information may contact the Campus Companion development team.\n\nRequests will be reviewed and handled in accordance with applicable requirements.",
    },
    {
        number: "09",
        icon: "people-outline",
        title: "Children's Privacy",
        content:
            "Campus Companion is intended for university students and general campus users. The application is not specifically designed to collect personal information from children under the age of 13.",
    },
    {
        number: "10",
        icon: "document-text-outline",
        title: "Changes to This Privacy Policy",
        content:
            "This Privacy Policy may be updated as Campus Companion develops and introduces new features.\n\nChanges will be reflected on this page, along with an updated revision date. Users are encouraged to review this policy periodically.",
    },
    {
        number: "11",
        icon: "mail-outline",
        title: "Contact Information",
        content:
            "If you have questions, concerns, or requests regarding this Privacy Policy or the information collected by Campus Companion, please contact the development team.",
        bullets: [
            "Application: Campus Companion",
            "Organization: OwlTech – Campus Companion Development Team",
            "Contact: Insert project contact email",
        ],
    },
];

export default function PrivacyPolicyScreen() {
    const router = useRouter();

    return (
        <SafeAreaView
            style={globalStyles.privacyContainer}
            edges={["top"]}
        >
            <StatusBar
                barStyle="dark-content"
            />

            {/* Header */}
            <View style={globalStyles.privacyHeader}>
                <Pressable
                    style={globalStyles.privacyBackButton}
                    onPress={() => router.back()}
                    hitSlop={10}
                >
                    <Ionicons
                        name="arrow-back"
                        size={23}
                        color="#222222"
                    />
                </Pressable>

                <Text style={globalStyles.privacyHeaderTitle}>
                    Privacy Policy
                </Text>

                <View style={globalStyles.privacyHeaderSpacer} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={
                    globalStyles.privacyScrollContent
                }
            >
                {/* Hero Section */}
                <View style={globalStyles.privacyHero}>
                    <View style={globalStyles.privacyHeroIcon}>
                        <Ionicons
                            name="shield-checkmark"
                            size={34}
                            color="#C69B19"
                        />
                    </View>

                    <Text style={globalStyles.privacyHeroTitle}>
                        Your Privacy Matters
                    </Text>

                    <Text style={globalStyles.privacyHeroDescription}>
                        Learn how Campus Companion collects, uses, and
                        protects your information.
                    </Text>

                    <View style={globalStyles.privacyUpdatedBadge}>
                        <Ionicons
                            name="calendar-outline"
                            size={14}
                            color="#8A6A13"
                        />
                        <Text style={globalStyles.privacyUpdatedText}>
                            Last Updated: December 3, 2026
                        </Text>
                    </View>
                </View>

                {/* Introduction Notice */}
                <View style={globalStyles.privacyNoticeCard}>
                    <Ionicons
                        name="lock-closed-outline"
                        size={21}
                        color="#C69B19"
                    />
                    <Text style={globalStyles.privacyNoticeText}>
                        We value your trust. This policy explains how
                        your information is handled when you use our
                        application.
                    </Text>
                </View>

                {/* Policy Sections */}
                {privacySections.map((section) => (
                    <View
                        key={section.number}
                        style={globalStyles.privacySectionCard}
                    >
                        <View style={globalStyles.privacySectionHeader}>
                            <View style={globalStyles.privacySectionIcon}>
                                <Ionicons
                                    name={section.icon}
                                    size={21}
                                    color="#B58A12"
                                />
                            </View>

                            <View style={globalStyles.privacySectionHeading}>
                                <Text style={globalStyles.privacySectionNumber}>
                                    SECTION {section.number}
                                </Text>

                                <Text style={globalStyles.privacySectionTitle}>
                                    {section.title}
                                </Text>
                            </View>
                        </View>

                        <Text style={globalStyles.privacySectionContent}>
                            {section.content}
                        </Text>

                        {section.bullets && (
                            <View style={globalStyles.privacyBulletContainer}>
                                {section.bullets.map((bullet, index) => (
                                    <View
                                        key={index}
                                        style={globalStyles.privacyBulletRow}
                                    >
                                        <View
                                            style={globalStyles.privacyBulletDot}
                                        />
                                        <Text
                                            style={globalStyles.privacyBulletText}
                                        >
                                            {bullet}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        {section.footer && (
                            <Text style={globalStyles.privacySectionFooter}>
                                {section.footer}
                            </Text>
                        )}
                    </View>
                ))}

                {/* Closing */}
                <View style={globalStyles.privacyClosingCard}>
                    <Ionicons
                        name="checkmark-circle-outline"
                        size={29}
                        color="#C69B19"
                    />

                    <Text style={globalStyles.privacyClosingTitle}>
                        Thank You for Using Campus Companion
                    </Text>

                    <Text style={globalStyles.privacyClosingText}>
                        By using Campus Companion, you acknowledge that
                        you have had the opportunity to review this
                        Privacy Policy.
                    </Text>
                </View>

                <Text style={globalStyles.privacyFooterText}>
                    Campus Companion{"\n"}
                    OwlTech Development Team
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

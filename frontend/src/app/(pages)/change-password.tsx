import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { globalStyles } from "../../../styles/global";

export default function ChangePasswordScreen() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const PasswordInput = ({
    label,
    value,
    onChangeText,
    visible,
    onToggle,
    placeholder,
  }: {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    visible: boolean;
    onToggle: () => void;
    placeholder: string;
  }) => (
    <View style={globalStyles.passwordField}>
      <Text style={globalStyles.passwordLabel}>{label}</Text>

      <View style={globalStyles.passwordInputHolder}>
        <TextInput
          style={globalStyles.passwordInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#999999"
          secureTextEntry={!visible}
          autoCapitalize="none"
        />

        <Pressable onPress={onToggle} hitSlop={10}>
          <Ionicons
            name={visible ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#777777"
          />
        </Pressable>
      </View>
    </View>
  );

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
          Change Password
        </Text>

        <View style={globalStyles.aboutHeaderSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={globalStyles.passwordScrollContent}
      >
        {/* Hero */}
        <View style={globalStyles.passwordHero}>
          <View style={globalStyles.passwordHeroIcon}>
            <Ionicons
              name="lock-closed-outline"
              size={38}
              color="#C69B19"
            />
          </View>

          <Text style={globalStyles.passwordHeroTitle}>
            Update Your Password
          </Text>

          <Text style={globalStyles.passwordHeroDescription}>
            Manage your account security by updating your password.
          </Text>
        </View>

        {/* Password Form */}
        <View style={globalStyles.passwordCard}>
          <PasswordInput
            label="Current Password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            visible={showCurrent}
            onToggle={() => setShowCurrent(!showCurrent)}
            placeholder="Enter current password"
          />

          <PasswordInput
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            visible={showNew}
            onToggle={() => setShowNew(!showNew)}
            placeholder="Enter new password"
          />

          <PasswordInput
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            visible={showConfirm}
            onToggle={() => setShowConfirm(!showConfirm)}
            placeholder="Confirm new password"
          />

          <View style={globalStyles.passwordRequirements}>
            <Text style={globalStyles.passwordRequirementsTitle}>
              Password Tips
            </Text>

            <Text style={globalStyles.passwordRequirementText}>
              • Use at least 8 characters.
            </Text>

            <Text style={globalStyles.passwordRequirementText}>
              • Include a combination of letters and numbers.
            </Text>

            <Text style={globalStyles.passwordRequirementText}>
              • Avoid using easily guessed information.
            </Text>
          </View>

          <View style={globalStyles.passwordDisabledButton}>
            <Text style={globalStyles.passwordDisabledButtonText}>
              Update Password
            </Text>
          </View>

          <Text style={globalStyles.passwordComingSoon}>
            <Ionicons name="information-circle-outline" size={14} />
            {" "}Password updates are coming soon.
          </Text>
        </View>

        {/* Security Notice */}
        <View style={globalStyles.passwordNotice}>
          <Ionicons
            name="shield-checkmark-outline"
            size={23}
            color="#C69B19"
          />

          <View style={globalStyles.passwordNoticeInfo}>
            <Text style={globalStyles.passwordNoticeTitle}>
              Account Security
            </Text>

            <Text style={globalStyles.passwordNoticeText}>
              Password management will become available once
              account security services are fully implemented.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

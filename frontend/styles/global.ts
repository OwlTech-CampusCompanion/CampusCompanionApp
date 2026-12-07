import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    // ==================================================
    // GENERAL LAYOUT
    // ==================================================
    container: {
        flex: 1,
    },

    // ==================================================
    // SHARED TEXT STYLES
    // ==================================================
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
    },

    text: {
        fontSize: 16,
    },

    h2: {
        fontSize: 24,
        fontWeight: "bold",
    },

    h3: {
        fontSize: 18,
    },

    h4: {
        fontSize: 22,
        fontWeight: "bold"
    },

    h5: {
        color: "white",
        fontSize: 16
    },

    buttonText: {
        margin: "auto",
        fontSize: 18,
        fontWeight: "bold",
        color: "white",
    },

    textTab: {
        color: "white",
        fontWeight: "bold",
        fontSize: 18,
    },

    // ==================================================
    // HEADER AND NAVIGATION TABS
    // ==================================================
    logoBackground: {
        backgroundColor: "black",
        padding: 30,
        marginBottom: 20,
    },

    logoTabsBackground: {
        backgroundColor: "black",
        padding: 25,
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        height: 100,
    },

    tabsLogo: {
        width: 40,
        height: 40,
    },

    tabsTitle: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
    },

    notifyLogo: {
        color: "white",
        height: 30,
        width: 30,
    },

    tabPress: {
        backgroundColor: "black",
        height: 100,
        width: 90,
        borderRadius: 16,
        alignItems: "center",
        padding: 10,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        // Andriod shadow
        elevation: 6,
    },

    tabHolder: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 5,
        marginBottom: 30
    },

    // ==================================================
    // LOGIN AND SIGNUP SCREENS
    // ==================================================
    loginBody: {
        marginTop: 40
    },

    logo: {
        height: 150,
        width: 150,
        margin: "auto",
        padding: 10,
        marginTop: 20,
    },

    loginInput: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: "rgba(52, 52, 52, 0.05)",
        width: 350,
        margin: "auto",
        marginBottom: 20,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
        
    },

    iconLogo: {
        width: 20,
        height: 20,
        marginRight: 8,
        marginLeft: 8
    },

    icon: {
        width: 20,
        height: 20,
        marginTop: 10
    },

    input: {
        flex: 1,
        paddingVertical: 8,
        fontSize: 16,
        height: 50,
    },

    loginLinks: {
        flex: 1,
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center"
    },

    loginButton: {
        borderRadius: 12,
        backgroundColor: "black",
        width: 350,
        height: 50,
        marginBottom: 20,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    signupLink: {
        fontSize: 16,
        fontWeight: "bold",
        fontStyle: "italic"
    },

    loginLink: {
        fontSize: 16,
        fontWeight: "bold",
        fontStyle: "italic"
    },

    // ==================================================
    // SHARED SCREEN TITLES AND HEADINGS
    // ==================================================
    hTitles: {
        padding: 10,
        flexDirection: "column",
        marginLeft: 10,
        marginBottom: 10
    },

    homeTitles: {
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginLeft: 10,
    },

    Titles: {
        padding: 10,
        marginLeft: 10,
        marginBottom: 10,
        marginTop: 20
    },

    // ==================================================
    // HOME SCREEN AND QUICK ACCESS
    // ==================================================
    quickTabs: {
        flexDirection: "row",
        gap: 6,
        justifyContent: "center",
    },

    accessTabs: {
        gap: 10
    },

    tabs: {
        backgroundColor: "black",
        padding: 10,
        gap: 10,
        borderRadius: 16,
        height: 125,
        justifyContent: "center",
        alignItems: "center",

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        // Andriod shadow
        elevation: 6,
    },

    accessTitles: {
        padding: 10,
        flexDirection: "column",
        justifyContent: "space-between",
        marginLeft: 10,
        marginTop: 25
    },

    eventActivity: {
        color: "white"
    },

    // ==================================================
    // EVENTS SCREEN AND EVENT CARDS
    // ==================================================
    eventCard: {
        flexDirection: "row",
        backgroundColor: "black",
        borderRadius: 16,
        padding: 16,
        margin: 10,
        
        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    eventDate: {
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 10,
        backgroundColor: "white",
        borderRadius: 10,
        padding: 10,
        width: 75
    },

    eventMonth: {
        fontSize: 14,
        fontWeight: "bold",
        color: "black",
    },

    eventDay: {
        fontSize: 28,
        fontWeight: "bold",
        color: "black",
    },

    eventInfo: {
        marginLeft: 15,
        justifyContent: "center"
    },

    eventName: {
        fontWeight: "bold",
        color: "white",
    },

    eventLocation: {
        color: "white",
    },

    eventTime: {
        color: "white",
    },

    eventButtons: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 10
    },

    eventTitles: {
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginLeft: 10,
    },

    eventPress: {
        backgroundColor: "black",
        borderRadius: 12,
        width: 120,
        height: 40,
        marginBottom: 20,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        // Andriod shadow
        elevation: 6,
    },

    rsvp: {
        backgroundColor: "white",
        alignItems: "center",
        borderRadius: 10,
        width: 100,
        margin: 10,
        padding: 4
    },

    eventsCard: {
        flexDirection: "row",
        backgroundColor: "black",
        borderRadius: 16,
        padding: 10,
        margin: 10,
        height: 150,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    eventImage: {
        marginLeft: 10,
        borderRadius: 16,
        width: 150,
        height: 130
    },

    // ==================================================
    // MAP SCREEN AND MAP CONTROLS
    // ==================================================
    searchInput: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: "rgba(52, 52, 52, 0.05)",
        width: 350,
        marginLeft: 20,
        marginBottom: 30,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    map: {
        width: "100%",
        height: 400,
        marginBottom: 30,
    },

    mapPress: {
    borderRadius: 16,
    backgroundColor: "black",
    width: 90,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,

    // iOS shadow
    shadowColor: "#000000",
    shadowOffset: {
        width: 0,
        height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,

    // Android shadow
    elevation: 6,
    },

    mapButtons: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 4
    },

    mapButtonText: {
        fontSize: 14,
        fontWeight: "bold",
        color: "black",
    },

    mapStopsText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    width: "100%",
    includeFontPadding: false,
    },  

    pressMap: {
        width: "100%",
    },

    viewMap: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: "#D9B84B",
        borderRadius: 12,
        backgroundColor: "#FFFCF2",
    },

    // ==================================================
    // LOCATION CARDS AND FAVORITES
    // ==================================================
    locationCard: {
        backgroundColor: "black",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        gap: 6,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        // Andriod shadow
        elevation: 6,

    },

    locationHolder: {
        gap: 16
    },

    locationHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    locationImage: {
        width: 70,
        height: 70,
        borderRadius: 12,
    },

    locationInfo: {
        flex: 1,
        gap: 4,
        alignItems: "center"
    },

    favoriteStar: {
        padding: 4,
    },

    starIcon: {
        fontSize: 24,
        color: "#D6A400",
    },

    savedTabs: {
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
    },

    savedTop: {
        margin: "auto",
        marginBottom: 10
    },

    // ==================================================
    // DINING SCREEN
    // ==================================================
   diningCard: {
    flexDirection: "row",
    backgroundColor: "black",
    borderRadius: 16,
    padding: 10,
    margin: 10,
    alignItems: "center",

    // iOS shadow
    shadowColor: "#000000",
    shadowOffset: {
        width: 0,
        height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,

    // Android shadow
    elevation: 10,
    },

    diningImage: {
        marginLeft: 5,
        borderRadius: 16,
        width: 120,
        height: 120,
    },

    diningInfo: {
        flex: 1,
        flexShrink: 1,
        minWidth: 0,
        marginLeft: 12,
        marginRight: 5,
        justifyContent: "center",
    },

    diningName: {
        fontWeight: "bold",
        color: "white",
        flexShrink: 1,
        flexWrap: "wrap",
    },

    diningTime: {
        color: "white",
        flexShrink: 1,
        flexWrap: "wrap",
        marginTop: 5,
    },

    diningLocation: {
        color: "white",
        flexShrink: 1,
        flexWrap: "wrap",
        marginTop: 5,
    },
    // ==================================================
    // SHUTTLE SCREEN
    // ==================================================
    
    shuttlePressable: {
        justifyContent: "center",
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 10,
    },

    shuttlePress: {
        backgroundColor: "black",
        borderRadius: 16,
        flex: 1,
        alignItems: "center",

        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        elevation: 6,
    },

    shuttleTitles: {
        marginTop: 40,
        padding: 10,
        marginLeft: 10,
    },

    shuttleText: {
        fontSize: 20,
        color: "white",
        fontWeight: "bold",
        padding: 15,
    },

    shuttleTabs: {
        flexDirection: "column",
        gap: 6,
    },

    shuttleCard: {
    borderRadius: 16,
    backgroundColor: "black",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 14,
    marginHorizontal: 10,
    marginVertical: 6,
    minHeight: 110,

    shadowColor: "#000000",
    shadowOffset: {
        width: 0,
        height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,

    elevation: 10,
    },

    shuttleImage: {
        width: 50,
        height: 50,
        resizeMode: "contain",
        marginRight: 12,
    },

    shuttleInfo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 6,
    },

    shuttleName: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
        flexShrink: 1,
    },

    shuttleDate: {
        color: "white",
        fontSize: 14,
    },

    shuttleTime: {
    color: "white",
    fontSize: 12,
    lineHeight: 18,
    },

    liveTime: {
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 8,
    },

    liveText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 20,
    },

    shuttleExpanded: {
        backgroundColor: "#F2F2F2",
        borderRadius: 14,
        marginHorizontal: 10,
        marginTop: -2,
        marginBottom: 10,
        padding: 15,
    },

    shuttleExpandedTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "black",
        marginBottom: 8,
        marginTop: 5,
    },

    shuttleExpandedText: {
        fontSize: 14,
        color: "black",
        lineHeight: 22,
    },

    shuttleStop: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 5,
    },

    shuttleStopNumber: {
        fontSize: 14,
        fontWeight: "bold",
        color: "black",
        width: 28,
    },

    // ==================================================
    // NOTIFICATIONS SCREEN
    // ==================================================
    notifyTop: {
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        padding: 10,
        marginTop: 40,
        marginBottom: 20
    },

    notifyButtons: {
        gap: 4,
        flexDirection: "row",
        justifyContent: "space-evenly",
    },

    notifyPress: {
        backgroundColor: "black",
        height: 50,
        width: 90,
        borderRadius: 16,
        margin: "auto",
        marginBottom: 20,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,

        // Andriod shadow
        elevation: 6,
    },

    notifyTabs: {
        flexDirection: "column",
        justifyContent: "center",
        gap: 8,
    },

    notifyCard: {
        borderRadius: 16,
        backgroundColor: "black",
        justifyContent: "space-between",
        flexDirection: "row",
        padding: 10,
        margin: 10,
        height: 100,
        alignItems: "center",

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    notifyImage: {
        marginLeft: 10,
        borderRadius: 12,
        width: 75,
        height: 75,
        padding: 10
    },

    notifyInfo: {
        justifyContent: "space-evenly",
        flexDirection: "column",
        alignItems: "center"
    },

    notifyName: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },

    notifyDescription: {
        color: "white",
        fontSize: 14,
    },

    notifyTime: {
        color: "white",
        fontSize: 14,
    },

    Marking: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold"
    },

    // ==================================================
    // PROFILE SCREEN
    // ==================================================
    profileBackground: {
        alignItems: "center",
        marginTop: 40,
        marginBottom: 10,
        gap: 10
    },

    profileImage: {
        height: 150,
        width: 150,
        backgroundColor: "black",
        borderRadius: 100,
        margin: 20
    },

    profileTabs: {
        gap: 5,
        margin: 10,
        marginBottom: 50
    },

    profileTab: {
        backgroundColor: "black",
        padding: 10,
        width: 300,
        margin: "auto",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 12,
        height: 50,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    logoutButton: {
        borderRadius: 12,
        backgroundColor: "black",
        width: 350,
        height: 50,
        margin: "auto",

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    // ==================================================
    // SETTINGS SCREEN
    // ==================================================
    settingsTabs: {
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
        marginBottom: 10
    },

    settingsTab: {
        backgroundColor: "black",
        padding: 10,
        width: 300,
        margin: "auto",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 12,
        height: 50,
        marginBottom: 10,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,

        // Andriod shadow
        elevation: 10,
    },

    settingsText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
    },

    settingsHolder: {
        margin: 15
    },

    settingsTop: {
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        padding: 10,
        marginTop: 40,
    },


    // ==================================================
    // PRIVACY POLICY SCREEN
    // ==================================================
    privacyContainer: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },

    privacyHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#EEEEEE",
    },

    privacyBackButton: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },

    privacyHeaderTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#222222",
    },

    privacyHeaderSpacer: {
        width: 40,
    },

    privacyScrollContent: {
        padding: 16,
        paddingBottom: 35,
    },

    privacyHero: {
        alignItems: "center",
        paddingVertical: 25,
        paddingHorizontal: 15,
    },

    privacyHeroIcon: {
        width: 75,
        height: 75,
        borderRadius: 40,
        backgroundColor: "#FFFCF2",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
    },

    privacyHeroTitle: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#222222",
        textAlign: "center",
        marginBottom: 10,
    },

    privacyHeroDescription: {
        fontSize: 15,
        color: "#666666",
        textAlign: "center",
        lineHeight: 22,
        paddingHorizontal: 10,
    },

    privacyUpdatedBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#FFFCF2",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginTop: 18,
    },

    privacyUpdatedText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#8A6A13",
    },

    privacyNoticeCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#FFFCF2",
        borderWidth: 1,
        borderColor: "#F0E2B5",
        borderRadius: 14,
        padding: 15,
        marginBottom: 18,
    },

    privacyNoticeText: {
        flex: 1,
        fontSize: 14,
        color: "#444444",
        lineHeight: 21,
    },

    privacySectionCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#EAEAEA",
        padding: 16,
        marginBottom: 15,

        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
        elevation: 4,
    },

    privacySectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
        gap: 12,
    },

    privacySectionIcon: {
        width: 43,
        height: 43,
        borderRadius: 12,
        backgroundColor: "#FFFCF2",
        alignItems: "center",
        justifyContent: "center",
    },

    privacySectionHeading: {
        flex: 1,
    },

    privacySectionNumber: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#B58A12",
        marginBottom: 3,
    },

    privacySectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222222",
    },

    privacySectionContent: {
        fontSize: 14,
        color: "#444444",
        lineHeight: 22,
    },

    privacyBulletContainer: {
        gap: 11,
        marginTop: 12,
    },

    privacyBulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },

    privacyBulletDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: "#C69B19",
        marginTop: 7,
    },

    privacyBulletText: {
        flex: 1,
        fontSize: 14,
        color: "#444444",
        lineHeight: 21,
    },

    privacySectionFooter: {
        fontSize: 13,
        color: "#777777",
        lineHeight: 20,
        marginTop: 14,
        fontStyle: "italic",
    },

    privacyClosingCard: {
        alignItems: "center",
        backgroundColor: "#FFFCF2",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#F0E2B5",
        padding: 22,
        marginTop: 5,
    },

    privacyClosingTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222222",
        textAlign: "center",
        marginTop: 12,
        marginBottom: 8,
    },

    privacyClosingText: {
        fontSize: 14,
        color: "#555555",
        textAlign: "center",
        lineHeight: 21,
    },

    privacyFooterText: {
        fontSize: 13,
        color: "#888888",
        textAlign: "center",
        lineHeight: 21,
        marginTop: 22,
    },


    // ==================================================
    // ABOUT CAMPUS COMPANION SCREEN
    // ==================================================
    aboutHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#EEEEEE",
    },

    aboutBackButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
    },

    aboutHeaderTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222222",
    },

    aboutHeaderSpacer: {
        width: 40,
    },

    aboutScrollContent: {
        padding: 16,
        paddingBottom: 40,
    },

    aboutHero: {
        alignItems: "center",
        paddingVertical: 25,
        marginBottom: 15,
    },

    aboutHeroIcon: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: "#FFF8E5",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#E8D49A",
    },

    aboutHeroTitle: {
        fontSize: 27,
        fontWeight: "bold",
        color: "#222222",
        marginBottom: 5,
    },

    aboutHeroSubtitle: {
        fontSize: 16,
        color: "#666666",
    },

    aboutTeamBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#FFF8E5",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        marginTop: 15,
    },

    aboutTeamBadgeText: {
        color: "#8A6A13",
        fontWeight: "bold",
        fontSize: 13,
    },

    aboutIntroCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "black",
        borderRadius: 16,
        padding: 18,
        marginBottom: 25,
    },

    aboutIntroText: {
        flex: 1,
        color: "white",
        fontSize: 14,
        lineHeight: 22,
    },

    aboutSectionHeading: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#222222",
        marginBottom: 12,
        marginTop: 10,
    },

    aboutSectionCard: {
        backgroundColor: "white",
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#EEEEEE",
        elevation: 3,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    aboutSectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 12,
    },

    aboutSectionIcon: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: "#FFF8E5",
        alignItems: "center",
        justifyContent: "center",
    },

    aboutSectionHeadingText: {
        flex: 1,
    },

    aboutSectionNumber: {
        color: "#A17B17",
        fontSize: 11,
        fontWeight: "bold",
        marginBottom: 3,
    },

    aboutSectionTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#222222",
    },

    aboutSectionContent: {
        fontSize: 14,
        lineHeight: 22,
        color: "#555555",
    },

    aboutTechnologyRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#EEEEEE",
        gap: 12,
    },

    aboutTechnologyIcon: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: "#FFF8E5",
        alignItems: "center",
        justifyContent: "center",
    },

    aboutTechnologyInfo: {
        flex: 1,
    },

    aboutTechnologyName: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#222222",
    },

    aboutTechnologyDescription: {
        fontSize: 13,
        color: "#777777",
        marginTop: 3,
    },

    aboutClosingCard: {
        alignItems: "center",
        backgroundColor: "black",
        borderRadius: 16,
        padding: 22,
        marginTop: 15,
    },

    aboutClosingTitle: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 12,
        marginBottom: 8,
        textAlign: "center",
    },

    aboutClosingText: {
        color: "#DDDDDD",
        fontSize: 14,
        lineHeight: 22,
        textAlign: "center",
    },

    aboutFooter: {
        textAlign: "center",
        color: "#888888",
        fontSize: 12,
        lineHeight: 20,
        marginTop: 25,
    },


    // ==================================================
    // CHANGE PASSWORD SCREEN
    // ==================================================
    passwordScrollContent: {
        padding: 16,
        paddingBottom: 40,
    },

    passwordHero: {
        alignItems: "center",
        paddingVertical: 25,
        marginBottom: 10,
    },

    passwordHeroIcon: {
        width: 85,
        height: 85,
        borderRadius: 45,
        backgroundColor: "#FFF8E5",
        borderWidth: 1,
        borderColor: "#E8D49A",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
    },

    passwordHeroTitle: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#222222",
        marginBottom: 8,
    },

    passwordHeroDescription: {
        fontSize: 14,
        color: "#777777",
        textAlign: "center",
        lineHeight: 21,
    },

    passwordCard: {
        backgroundColor: "white",
        borderRadius: 16,
        padding: 18,
        borderWidth: 1,
        borderColor: "#EEEEEE",
        elevation: 3,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    passwordField: {
        marginBottom: 18,
    },

    passwordLabel: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#333333",
        marginBottom: 8,
    },

    passwordInputHolder: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#DDDDDD",
        borderRadius: 10,
        paddingHorizontal: 12,
        backgroundColor: "#FAFAFA",
        height: 52,
    },

    passwordInput: {
        flex: 1,
        fontSize: 15,
        color: "#222222",
    },

    passwordRequirements: {
        backgroundColor: "#FFF8E5",
        padding: 14,
        borderRadius: 10,
        marginTop: 5,
        marginBottom: 20,
    },

    passwordRequirementsTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#8A6A13",
        marginBottom: 8,
    },

    passwordRequirementText: {
        fontSize: 13,
        color: "#666666",
        lineHeight: 22,
    },

    passwordDisabledButton: {
        backgroundColor: "#999999",
        borderRadius: 12,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },

    passwordDisabledButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },

    passwordComingSoon: {
        color: "#888888",
        fontSize: 12,
        textAlign: "center",
        marginTop: 12,
    },

    passwordNotice: {
        flexDirection: "row",
        gap: 12,
        backgroundColor: "black",
        borderRadius: 14,
        padding: 16,
        marginTop: 20,
    },

    passwordNoticeInfo: {
        flex: 1,
    },

    passwordNoticeTitle: {
        color: "white",
        fontWeight: "bold",
        fontSize: 15,
        marginBottom: 5,
    },

    passwordNoticeText: {
        color: "#DDDDDD",
        fontSize: 13,
        lineHeight: 20,
    },


appearanceScrollContent: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 35,
},

appearanceHero: {
  alignItems: "center",
  marginBottom: 30,
},

appearanceHeroIcon: {
  width: 65,
  height: 65,
  borderRadius: 22,
  backgroundColor: "#F8F1DF",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 14,
},

appearanceHeroTitle: {
  fontSize: 21,
  fontWeight: "700",
  color: "#171717",
  textAlign: "center",
  marginBottom: 8,
},

appearanceHeroDescription: {
  fontSize: 14,
  color: "#777",
  textAlign: "center",
  lineHeight: 21,
  paddingHorizontal: 15,
},

appearanceSection: {
  marginBottom: 25,
},

appearanceSectionTitle: {
  fontSize: 12,
  fontWeight: "700",
  color: "#888",
  letterSpacing: 1,
  marginBottom: 11,
  marginLeft: 3,
},

appearanceCard: {
  backgroundColor: "#FFFFFF",
  borderRadius: 16,
  paddingHorizontal: 15,
  borderWidth: 1,
  borderColor: "#EEEEEE",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 5,
  elevation: 2,
},

appearanceThemeOption: {
  flexDirection: "row",
  alignItems: "center",
  paddingVertical: 16,
},

appearanceUnavailable: {
  opacity: 0.65,
},

appearanceThemeIcon: {
  width: 42,
  height: 42,
  borderRadius: 12,
  backgroundColor: "#F1F1F1",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 13,
},

appearanceThemeInfo: {
  flex: 1,
},

appearanceThemeTitle: {
  fontSize: 15,
  fontWeight: "600",
  color: "#222",
  marginBottom: 4,
},

appearanceThemeDescription: {
  fontSize: 12,
  color: "#888",
},

appearanceDivider: {
  height: 1,
  backgroundColor: "#EEEEEE",
},

appearanceComingSoonBadge: {
  backgroundColor: "#F3F3F3",
  borderRadius: 20,
  paddingHorizontal: 10,
  paddingVertical: 5,
  marginLeft: 8,
},

appearanceComingSoonText: {
  fontSize: 10,
  fontWeight: "600",
  color: "#888",
},

appearanceFeatureOption: {
  flexDirection: "row",
  alignItems: "center",
  paddingVertical: 17,
},

appearanceFeatureIcon: {
  width: 42,
  height: 42,
  borderRadius: 12,
  backgroundColor: "#F1F1F1",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 13,
},

appearanceNotice: {
  flexDirection: "row",
  alignItems: "flex-start",
  backgroundColor: "#FBF7EC",
  borderRadius: 14,
  padding: 16,
  marginTop: 2,
},

appearanceNoticeContent: {
  flex: 1,
  marginLeft: 10,
},

appearanceNoticeTitle: {
  fontSize: 14,
  fontWeight: "700",
  color: "#333",
  marginBottom: 6,
},

appearanceNoticeText: {
  fontSize: 12,
  color: "#777",
  lineHeight: 19,
},

appearanceFooter: {
  textAlign: "center",
  fontSize: 11,
  color: "#AAAAAA",
  marginTop: 25,
},

});

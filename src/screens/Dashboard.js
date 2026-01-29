import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function Dashboard({ navigation }) {
    return (
        <View style={styles.mainContainer}>
            {/* Top Header Section */}
            <View style={styles.headerContainer}>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.headerContent}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="settings-sharp" size={24} color="#004D40" />
                        </View>
                        <View style={styles.headerTextContainer}>
                            <Text style={styles.greetingText}>Hello, Alex</Text>
                            <Text style={styles.subGreetingText}>System is ready</Text>
                        </View>
                        <View style={styles.avatarContainer}>
                            <Ionicons name="person" size={30} color="#fff" />
                        </View>
                    </View>

                    {/* Status Bar */}
                    <View style={styles.statusBar}>
                        <Ionicons name="checkmark-circle" size={20} color="#004D40" />
                        <Text style={styles.statusText}>You are protected</Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Main Content */}
            <ScrollView style={styles.contentContainer} contentContainerStyle={styles.scrollContent}>

                {/* SOS Button */}
                <TouchableOpacity
                    style={styles.sosButton}
                    onPress={() => navigation.navigate('SOS')}
                    activeOpacity={0.9}
                >
                    <View style={styles.sosIconContainer}>
                        <Text style={styles.sosIconText}>SOS</Text>
                    </View>
                    <View style={styles.sosTextContainer}>
                        <Text style={styles.sosTitle}>SOS HELP</Text>
                        <Text style={styles.sosSubtitle}>Emergency Assistance</Text>
                    </View>
                </TouchableOpacity>

                {/* Care Chat Button */}
                <TouchableOpacity
                    style={styles.chatButton}
                    onPress={() => navigation.navigate('Chatbot')}
                    activeOpacity={0.9}
                >
                    <View style={styles.chatIconBadge}>
                        <Ionicons name="chatbubble-ellipses-outline" size={28} color="#fff" />
                    </View>
                    <View style={styles.chatTextContainer}>
                        <Text style={styles.chatTitle}>Care Chat</Text>
                        <Text style={styles.chatSubtitle}>Message your assistant</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color="#ffffff80" />
                </TouchableOpacity>

                {/* Health & Safety Section */}
                <Text style={styles.sectionHeader}>Health & Safety</Text>

                {/* Fall Detection */}
                <TouchableOpacity
                    style={styles.cardFullWidth}
                    onPress={() => navigation.navigate('FallDetection')}
                >
                    <View style={[styles.iconBox, { backgroundColor: '#E0F2F1' }]}>
                        <FontAwesome5 name="user-injured" size={20} color="#00695C" />
                    </View>
                    <View style={styles.cardTextContainer}>
                        <Text style={styles.cardTitle}>Fall Detection</Text>
                        <Text style={styles.cardStatus}>ACTIVE & SAFE</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>

                {/* Grid Row: Contacts & Skin Check */}
                <View style={styles.gridRow}>
                    {/* Contacts */}
                    <TouchableOpacity
                        style={styles.cardSquare}
                        onPress={() => navigation.navigate('Contacts')}
                    >
                        <View style={[styles.iconBoxBig, { backgroundColor: '#FFF3E0' }]}>
                            <MaterialCommunityIcons name="contacts" size={30} color="#E65100" />
                        </View>
                        <Text style={styles.cardSquareTitle}>Contacts</Text>
                    </TouchableOpacity>

                    {/* Skin Checkup */}
                    <TouchableOpacity
                        style={styles.cardSquare}
                        onPress={() => navigation.navigate('SkinCheck')}
                    >
                        <View style={[styles.iconBoxBig, { backgroundColor: '#E1F5FE' }]}>
                            <FontAwesome5 name="briefcase-medical" size={26} color="#006064" />
                        </View>
                        <Text style={styles.cardSquareTitle}>Skin Checkup</Text>
                    </TouchableOpacity>
                </View>

                {/* Medical Records */}
                <TouchableOpacity
                    style={styles.cardFullWidth}
                    onPress={() => navigation.navigate('Records')}
                >
                    <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
                        <Ionicons name="document-text" size={22} color="#1565C0" />
                    </View>
                    <View style={styles.cardTextContainer}>
                        <Text style={styles.cardTitle}>Health Records</Text>
                        <Text style={styles.cardSubtitle}>View documents</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#F5F5F0', // Creamy background
    },
    headerContainer: {
        backgroundColor: '#004D40',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingBottom: 20,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    safeArea: {
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        marginTop: 10,
    },
    headerTextContainer: {
        alignItems: 'center',
    },
    greetingText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
    },
    subGreetingText: {
        color: '#B2DFDB',
        fontSize: 14,
    },
    iconCircle: {
        backgroundColor: '#fff',
        padding: 8,
        borderRadius: 20,
    },
    avatarContainer: {
        backgroundColor: '#80CBC4',
        padding: 8,
        borderRadius: 20,
    },
    statusBar: {
        backgroundColor: '#B2DFDB',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 15,
        justifyContent: 'center',
    },
    statusText: {
        color: '#004D40',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    contentContainer: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    sosButton: {
        backgroundColor: '#EF5350', // Red
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginBottom: 15,
        elevation: 4,
        shadowColor: '#EF5350',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    sosIconContainer: {
        backgroundColor: '#fff',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    sosIconText: {
        color: '#EF5350',
        fontWeight: 'bold',
        fontSize: 18,
    },
    sosTextContainer: {
        flex: 1,
    },
    sosTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    sosSubtitle: {
        color: '#FFCDD2',
        fontSize: 14,
    },
    chatButton: {
        backgroundColor: '#00695C', // Teal
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginBottom: 25,
        elevation: 3,
    },
    chatIconBadge: {
        backgroundColor: '#004D40',
        width: 50,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    chatTextContainer: {
        flex: 1,
    },
    chatTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    chatSubtitle: {
        color: '#80CBC4',
        fontSize: 14,
    },
    sectionHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#004D40',
        marginBottom: 15,
    },
    cardFullWidth: {
        backgroundColor: '#fff',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        marginBottom: 15,
        elevation: 2,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    cardTextContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#004D40',
    },
    cardStatus: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#4CAF50',
        marginTop: 2,
    },
    cardSubtitle: {
        fontSize: 12,
        color: '#aaa',
        marginTop: 2,
    },
    gridRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    cardSquare: {
        backgroundColor: '#fff',
        width: '47%',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        elevation: 2,
        aspectRatio: 1,
        justifyContent: 'center',
    },
    iconBoxBig: {
        width: 60,
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardSquareTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#004D40',
    },
});

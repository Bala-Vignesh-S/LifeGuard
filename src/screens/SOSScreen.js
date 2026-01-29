import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Linking, Platform, SafeAreaView, Dimensions, Animated, Easing } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function SOSScreen({ navigation, route }) {
    // Read params to see if this was triggered by fall detection
    const isAutoTrigger = route.params?.autoSend || false;

    const [countdown, setCountdown] = useState(10); // 10s countdown as per new design
    const [isActive, setIsActive] = useState(true);
    const [locationAddress, setLocationAddress] = useState('Fetching location...');

    // Animation for pulsing circles
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        startPulse();
        fetchLocation();
    }, []);

    useEffect(() => {
        let interval = null;
        if (isActive && countdown > 0) {
            interval = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
        } else if (countdown === 0 && isActive) {
            // Timer finished -> Auto Alert
            handleAlertFamily();
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, countdown]);

    const startPulse = () => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.2,
                    duration: 1000,
                    useNativeDriver: true,
                    easing: Easing.inOut(Easing.ease),
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                    easing: Easing.inOut(Easing.ease),
                }),
            ])
        ).start();
    };

    const fetchLocation = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setLocationAddress('Permission Denied');
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            // Reverse geocode could go here to get street address like "123 Safety Way"
            // For now using coords
            setLocationAddress(`Lat: ${loc.coords.latitude.toFixed(4)}, Lng: ${loc.coords.longitude.toFixed(4)}`);
        } catch (error) {
            setLocationAddress('Location Unavailable');
        }
    };

    const handleCallAmbulance = () => {
        setIsActive(false); // Stop countdown
        const number = '108';
        if (Platform.OS === 'android') {
            Linking.openURL(`tel:${number}`);
        } else {
            Linking.openURL(`telprompt:${number}`);
        }
    };

    const traverseContacts = async () => {
        try {
            const stored = await AsyncStorage.getItem('emergency_contacts');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    }

    const handleAlertFamily = async () => {
        setIsActive(false); // Stop countdown

        const contacts = await traverseContacts();
        const phoneNumbers = contacts.map(c => c.phone);

        if (phoneNumbers.length === 0) {
            Alert.alert("No Contacts", "No emergency contacts found.");
            return;
        }

        const message = `SOS! I need help. My location: ${locationAddress} - Sent via LifeGuard App`;

        const isAvailable = await SMS.isAvailableAsync();
        if (isAvailable) {
            await SMS.sendSMSAsync(phoneNumbers, message);
        } else {
            Alert.alert("Error", "SMS not available");
        }
    };

    const handleCancel = () => {
        setIsActive(false);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleCancel}>
                    <Ionicons name="close" size={30} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>EMERGENCY MODE{'\n'}ACTIVE</Text>
                <View style={{ width: 30 }} />
            </View>

            {/* GPS Status */}
            <View style={styles.locationContainer}>
                <View style={styles.locationBadge}>
                    <Ionicons name="location" size={12} color="#2196F3" />
                    <Text style={styles.locationText}>GPS TRACKING ENABLED</Text>
                </View>
                <Text style={styles.addressText}>Current: {locationAddress}</Text>
            </View>

            {/* Pulsing SOS Button */}
            <View style={styles.centerContainer}>
                <View style={styles.pulseDiskOuter}>
                    <Animated.View style={[styles.pulseDiskMid, { transform: [{ scale: pulseAnim }] }]}>
                        <View style={styles.pulseDiskInner}>
                            <Text style={styles.sosTextBig}>SOS</Text>
                            <Text style={styles.sosTextSmall}>LIFEGUARD</Text>
                        </View>
                    </Animated.View>
                </View>

                {/* Countdown Box */}
                <View style={styles.timerContainer}>
                    <Text style={styles.timerData}>{countdown < 10 ? `0${countdown}` : countdown}</Text>
                </View>
                <Text style={styles.timerLabel}>SECONDS</Text>

                <Text style={styles.infoText}>
                    Authorities will be notified automatically unless cancelled.
                </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionCard} onPress={handleCallAmbulance}>
                    <View style={[styles.iconBox, { backgroundColor: '#FF525233' }]}>
                        <FontAwesome5 name="ambulance" size={24} color="#FF5252" />
                    </View>
                    <Text style={styles.actionText}>Call Ambulance</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionCard} onPress={handleAlertFamily}>
                    <View style={[styles.iconBox, { backgroundColor: '#2196F333' }]}>
                        <MaterialCommunityIcons name="family-tree" size={28} color="#2196F3" />
                    </View>
                    <Text style={styles.actionText}>Alert Family</Text>
                </TouchableOpacity>
            </View>

            {/* Cancel Button */}
            <TouchableOpacity style={styles.bottomButton} onPress={handleCancel}>
                <Ionicons name="checkmark-circle" size={24} color="#aaa" />
                <Text style={styles.bottomButtonText}>I AM OK</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Dark Navy/Black theme
        paddingTop: Platform.OS === 'android' ? 30 : 0,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: 10,
        alignItems: 'flex-start',
    },
    headerTitle: {
        color: '#FF5252',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 1.2,
    },
    locationContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    locationText: {
        color: '#2196F3',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    addressText: {
        color: '#94A3B8',
        fontSize: 12,
    },
    centerContainer: {
        alignItems: 'center',
        marginTop: 40,
        flex: 1,
    },
    pulseDiskOuter: {
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: '#FF52521A', // Very faint red
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#FF525233',
    },
    pulseDiskMid: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: '#FF5252', // Main Red
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#FF5252',
        shadowOpacity: 0.5,
        shadowRadius: 20,
    },
    pulseDiskInner: {
        alignItems: 'center',
    },
    sosTextBig: {
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
    },
    sosTextSmall: {
        color: '#fff',
        fontSize: 10,
        letterSpacing: 2,
        marginTop: -5,
    },
    timerContainer: {
        backgroundColor: '#1E293B',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#FF5252',
        marginBottom: 5,
    },
    timerData: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
    },
    timerLabel: {
        color: '#64748B',
        fontSize: 10,
        letterSpacing: 2,
        marginBottom: 20,
    },
    infoText: {
        color: '#64748B',
        textAlign: 'center',
        width: '80%',
        fontSize: 13,
    },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    actionCard: {
        backgroundColor: '#1E293B',
        width: '47%',
        padding: 20,
        borderRadius: 20,
        alignItems: 'center',
        height: 120,
        justifyContent: 'center',
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    bottomButton: {
        marginHorizontal: 20,
        marginBottom: 30,
        backgroundColor: '#1E293B',
        paddingVertical: 20,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#334155',
    },
    bottomButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        marginLeft: 10,
        fontSize: 16,
        letterSpacing: 1.5,
    },
});

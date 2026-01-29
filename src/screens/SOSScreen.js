import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SOSScreen({ route, navigation }) {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('Initializing...');

    useEffect(() => {
        getLocationAndSend();
    }, []);

    const getContacts = async () => {
        try {
            const stored = await AsyncStorage.getItem('emergency_contacts');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error(e);
            return [];
        }
    };

    const getLocationAndSend = async () => {
        setStatus('Fetching Location...');

        // 1. Request Permissions
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Allow location access to send SOS.');
            setLoading(false);
            setStatus('Permission Denied');
            return;
        }

        // 2. Get Location
        try {
            let currentLocation = await Location.getCurrentPositionAsync({});
            setLocation(currentLocation);

            const { latitude, longitude } = currentLocation.coords;
            const mapsUrl = `http://maps.google.com/?q=${latitude},${longitude}`;
            const message = `HELP! I've detected a fall/emergency! My location: ${mapsUrl}`;

            // 3. Get Contacts and Send
            const contacts = await getContacts();
            const phoneNumbers = contacts.map(c => c.phone);

            if (phoneNumbers.length === 0) {
                Alert.alert('No Contacts', 'Please add emergency contacts first!');
                setStatus('No Contacts Found');
                setLoading(false);
                return;
            }

            setStatus('Sending SMS...');
            const isAvailable = await SMS.isAvailableAsync();
            if (isAvailable) {
                await SMS.sendSMSAsync(phoneNumbers, message);
                Alert.alert('SMS Sent', `Emergency message prepared for ${phoneNumbers.length} contacts.`);
                setStatus('SOS Prepared');
            } else {
                Alert.alert('Error', 'SMS is not available on this device');
                setStatus('SMS Unavailable');
            }
        } catch (error) {
            Alert.alert('Error', 'Could not fetch location');
            console.log(error);
            setStatus('Details Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>EMERGENCY SOS</Text>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="red" />
                    <Text style={styles.status}>{status}</Text>
                </View>
            ) : (
                <View style={styles.center}>
                    <Text style={[styles.status, { fontWeight: 'bold' }]}>
                        {status}
                    </Text>
                    {location && (
                        <Text style={styles.coods}>
                            LAT: {location.coords.latitude.toFixed(5)}
                            {"\n"}
                            LNG: {location.coords.longitude.toFixed(5)}
                        </Text>
                    )}

                    <TouchableOpacity style={styles.button} onPress={getLocationAndSend}>
                        <Text style={styles.buttonText}>RESEND SOS</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fffbe6', // Light alert color
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#D32F2F',
        textAlign: 'center',
        marginVertical: 40,
    },
    status: {
        fontSize: 20,
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    coods: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#D32F2F',
        padding: 15,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Modal, Vibration } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Audio } from 'expo-av';

export default function FallDetectionScreen({ navigation }) {
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });
    const [subscription, setSubscription] = useState(null);
    const [isFallDetected, setIsFallDetected] = useState(false);
    const [countdown, setCountdown] = useState(20);

    // Thresholds
    const FALL_THRESHOLD = 2.5; // g-force

    useEffect(() => {
        _subscribe();
        return () => _unsubscribe();
    }, []);

    useEffect(() => {
        if (isFallDetected) {
            if (countdown === 0) {
                triggerSOS();
                setIsFallDetected(false); // Reset after triggering
                setCountdown(20);
            } else {
                const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
                return () => clearTimeout(timer);
            }
        }
    }, [isFallDetected, countdown]);

    const _subscribe = () => {
        setSubscription(
            Accelerometer.addListener(accelerometerData => {
                setData(accelerometerData);
                detectFall(accelerometerData);
            })
        );
        Accelerometer.setUpdateInterval(100);
    };

    const _unsubscribe = () => {
        subscription && subscription.remove();
        setSubscription(null);
    };

    const detectFall = ({ x, y, z }) => {
        // Calculate total acceleration
        const totalAccel = Math.sqrt(x * x + y * y + z * z);

        if (totalAccel > FALL_THRESHOLD && !isFallDetected) {
            setIsFallDetected(true);
            Vibration.vibrate([500, 500, 500]); // Vibrate to alert user
        }
    };

    const cancelSOS = () => {
        setIsFallDetected(false);
        setCountdown(20);
        Alert.alert("Cancelled", "Emergency SOS cancelled.");
    };

    const triggerSOS = () => {
        Vibration.vibrate(2000);
        Alert.alert("SOS SENT", "Emergency contacts have been notified with your location.");
        // In next steps: specific SOS logic with Location/SMS
        navigation.navigate('SOS', { autoSend: true });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Fall Detection Active</Text>
            <View style={styles.sensorData}>
                <Text>X: {data.x.toFixed(2)}</Text>
                <Text>Y: {data.y.toFixed(2)}</Text>
                <Text>Z: {data.z.toFixed(2)}</Text>
            </View>

            <Text style={styles.instruction}>
                Keep the app open to monitor for falls.
                Shake the device hard to simulate a fall.
            </Text>

            {/* Fall Detected Modal/Overlay */}
            {isFallDetected && (
                <View style={styles.alertContainer}>
                    <Text style={styles.alertTitle}>FALL DETECTED!</Text>
                    <Text style={styles.alertText}>Sending SOS in</Text>
                    <Text style={styles.timer}>{countdown}</Text>
                    <TouchableOpacity style={styles.cancelButton} onPress={cancelSOS}>
                        <Text style={styles.cancelText}>I'M OK</Text>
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
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#2196F3',
    },
    sensorData: {
        marginBottom: 40,
    },
    instruction: {
        textAlign: 'center',
        color: '#777',
        marginBottom: 50,
    },
    alertContainer: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255,0,0,0.95)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    alertTitle: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
    },
    alertText: {
        fontSize: 20,
        color: '#fff',
    },
    timer: {
        fontSize: 80,
        fontWeight: 'bold',
        color: '#fff',
        marginVertical: 20,
    },
    cancelButton: {
        backgroundColor: '#fff',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
    },
    cancelText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#f00',
    },
});

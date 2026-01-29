import React, { useState, useEffect } from 'react';
import { Vibration, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { useNavigation } from '@react-navigation/native';

export default function GlobalFallDetector() {
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });
    const [subscription, setSubscription] = useState(null);
    const [isFallDetected, setIsFallDetected] = useState(false);
    const [countdown, setCountdown] = useState(20);

    // Navigation ref can be tricky in global component, 
    // but if this is inside NavigationContainer, we can use useNavigation.
    // If outside, we might need a ref. For now, assuming Inside or we use a basic alert first.
    const navigation = useNavigation();

    const FALL_THRESHOLD = 2.5; // g-force

    useEffect(() => {
        _subscribe();
        return () => _unsubscribe();
    }, []);

    const _subscribe = () => {
        setSubscription(
            Accelerometer.addListener(accelerometerData => {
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
        const totalAccel = Math.sqrt(x * x + y * y + z * z);
        if (totalAccel > FALL_THRESHOLD && !isFallDetected) {
            setIsFallDetected(true); // Prevent multi-trigger logic locally if needed, or just relying on nav
            Vibration.vibrate([500, 500, 500]);
            navigation.navigate('SOS', { autoSend: true });
            // Reset after a delay so it can detect again later
            setTimeout(() => setIsFallDetected(false), 5000);
        }
    };

    // No longer returning UI, just a logic component
    return null;
}

const styles = StyleSheet.create({});

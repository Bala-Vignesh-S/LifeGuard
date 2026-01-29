import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { FontAwesome5 } from '@expo/vector-icons';

export default function FallDetectionScreen() {
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });

    useEffect(() => {
        // Only subscribe to show data graph, NOT to trigger alert (handled globally)
        const subscription = Accelerometer.addListener(setData);
        Accelerometer.setUpdateInterval(200); // Slower update for UI is fine
        return () => subscription.remove();
    }, []);

    return (
        <View style={styles.container}>
            <FontAwesome5 name="shield-alt" size={80} color="#4CAF50" />
            <Text style={styles.statusTitle}>Active Monitoring</Text>
            <Text style={styles.statusDesc}>
                Fall detection is running in the background while the app is open.
            </Text>

            <View style={styles.card}>
                <Text style={styles.cardHeader}>Real-time Sensor Data</Text>
                <View style={styles.row}>
                    <Text style={styles.label}>X-Axis:</Text>
                    <Text style={styles.value}>{data.x.toFixed(2)}g</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Y-Axis:</Text>
                    <Text style={styles.value}>{data.y.toFixed(2)}g</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Z-Axis:</Text>
                    <Text style={styles.value}>{data.z.toFixed(2)}g</Text>
                </View>
            </View>

            <Text style={styles.note}>
                Note: If you shake the device now, the Global Alert will overlap this screen.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    statusTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginTop: 20,
    },
    statusDesc: {
        textAlign: 'center',
        color: '#555',
        marginVertical: 10,
        fontSize: 16,
    },
    card: {
        backgroundColor: '#f5f5f5',
        width: '100%',
        padding: 20,
        borderRadius: 15,
        marginVertical: 30,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    cardHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
        textAlign: 'center',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        color: '#777',
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        fontFamily: 'monospace',
    },
    note: {
        color: '#999',
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: 20,
    },
});

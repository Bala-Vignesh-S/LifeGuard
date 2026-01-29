import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function Dashboard({ navigation }) {
    const features = [
        { title: 'Fall Detection', screen: 'FallDetection', color: '#FF5252' },
        { title: 'Emergency SOS', screen: 'SOS', color: '#FF9800' },
        { title: 'Contacts', screen: 'Contacts', color: '#2196F3' },
        { title: 'Medical Chatbot', screen: 'Chatbot', color: '#4CAF50' },
        { title: 'Skin Check', screen: 'SkinCheck', color: '#9C27B0' },
        { title: 'Medical Records', screen: 'Records', color: '#607D8B' },
    ];

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Welcome Back!</Text>
            <Text style={styles.subHeader}>Select a service</Text>

            <View style={styles.grid}>
                {features.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.card, { backgroundColor: item.color }]}
                        onPress={() => navigation.navigate(item.screen)}
                    >
                        <Text style={styles.cardText}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 5,
    },
    subHeader: {
        fontSize: 18,
        color: '#666',
        marginBottom: 20,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        height: 120,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        elevation: 5,
    },
    cardText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 5,
    },
});

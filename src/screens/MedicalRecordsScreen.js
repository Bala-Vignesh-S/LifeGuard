import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

export default function MedicalRecordsScreen() {
    const [records, setRecords] = useState([
        { id: '1', title: 'Allergy', details: 'Peanuts', date: '2023-01-01' },
        { id: '2', title: 'Vaccination', details: 'COVID-19 Booster', date: '2023-06-15' },
    ]);
    const [title, setTitle] = useState('');
    const [details, setDetails] = useState('');

    const addRecord = () => {
        if (!title || !details) {
            Alert.alert('Error', 'Please enter title and details');
            return;
        }
        const newRecord = {
            id: Date.now().toString(),
            title,
            details,
            date: new Date().toISOString().split('T')[0]
        };
        setRecords([newRecord, ...records]);
        setTitle('');
        setDetails('');
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.recordTitle}>{item.title}</Text>
            <Text style={styles.recordDetails}>{item.details}</Text>
            <Text style={styles.recordDate}>{item.date}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>My Medical Records</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Record Title (e.g. Allergy, Surgery)"
                    value={title}
                    onChangeText={setTitle}
                />
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Details"
                    value={details}
                    onChangeText={setDetails}
                    multiline
                />
                <TouchableOpacity style={styles.addButton} onPress={addRecord}>
                    <Text style={styles.addButtonText}>Add Record</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={records}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                style={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#607D8B',
    },
    inputContainer: {
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    addButton: {
        backgroundColor: '#607D8B',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    list: {
        flex: 1,
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#eee',
        elevation: 2,
    },
    recordTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    recordDetails: {
        fontSize: 16,
        color: '#666',
        marginVertical: 5,
    },
    recordDate: {
        fontSize: 12,
        color: '#999',
        alignSelf: 'flex-end',
    },
});

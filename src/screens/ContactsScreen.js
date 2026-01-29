import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ContactsScreen() {
    const [contacts, setContacts] = useState([]);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const storedContacts = await AsyncStorage.getItem('emergency_contacts');
            if (storedContacts) {
                setContacts(JSON.parse(storedContacts));
            }
        } catch (e) {
            console.error(e);
        }
    };

    const saveContacts = async (newContacts) => {
        try {
            await AsyncStorage.setItem('emergency_contacts', JSON.stringify(newContacts));
            setContacts(newContacts);
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Failed to save contact');
        }
    };

    const addContact = () => {
        if (!name || !phone) {
            Alert.alert('Error', 'Please enter both name and phone number');
            return;
        }
        const newContact = { id: Date.now().toString(), name, phone };
        const updatedList = [...contacts, newContact];
        saveContacts(updatedList);
        setName('');
        setPhone('');
    };

    const removeContact = (id) => {
        const updatedList = contacts.filter(c => c.id !== id);
        saveContacts(updatedList);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text style={styles.contactPhone}>{item.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => removeContact(item.id)}>
                <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Contact Name"
                    value={name}
                    onChangeText={setName}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Phone Number"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />
                <TouchableOpacity style={styles.addButton} onPress={addContact}>
                    <Text style={styles.addButtonText}>Add Emergency Contact</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={contacts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                style={styles.list}
                ListEmptyComponent={<Text style={styles.emptyText}>No emergency contacts added yet.</Text>}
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
    },
    addButton: {
        backgroundColor: '#4CAF50',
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#2196F3',
    },
    contactName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    contactPhone: {
        fontSize: 16,
        color: '#666',
    },
    deleteText: {
        color: 'red',
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#888',
    },
});

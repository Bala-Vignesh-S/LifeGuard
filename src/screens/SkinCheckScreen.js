import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator, Alert, Modal } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

export default function SkinCheckScreen() {
    const [image, setImage] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [modelName, setModelName] = useState('Default Standard Model');
    const [isModelLoading, setIsModelLoading] = useState(false);

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'We need access to your photos to analyze skin issues.');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            setResult(null);
        }
    };

    const loadCustomModel = async () => {
        // Explanation of limitation
        Alert.alert(
            "Custom Model Loading",
            "Select your .pt file. Note: In this Expo prototype, we will simulate the loading process. Real implementation requires converting .pt to .tflite.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Select File", onPress: async () => {
                        const doc = await DocumentPicker.getDocumentAsync({ type: '*/*' });
                        if (doc.assets && doc.assets.length > 0) {
                            setIsModelLoading(true);
                            setTimeout(() => {
                                setModelName(doc.assets[0].name);
                                setIsModelLoading(false);
                                Alert.alert("Success", "Custom model loaded successfully!");
                            }, 2000);
                        }
                    }
                }
            ]
        );
    };

    const analyzeImage = () => {
        if (!image) return;

        setAnalyzing(true);
        // Mock Analysis Delay
        setTimeout(() => {
            setAnalyzing(false);
            // Logic could be customized based on "modelName" here
            const conditions = ['Eczema', 'Psoriasis', 'Healthy Skin', 'Acne', 'Dermatitis', 'Melanoma (Warning)'];
            const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
            setResult({
                condition: randomCondition,
                confidence: (Math.random() * (0.99 - 0.70) + 0.70).toFixed(2) * 100 + '%',
                modelUsed: modelName
            });
        }, 2500);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Skin Disease Detection</Text>

            {/* Model Selection */}
            <TouchableOpacity style={styles.modelSelector} onPress={loadCustomModel}>
                <Text style={styles.modelLabel}>Current Model:</Text>
                <Text style={styles.modelValue}>{isModelLoading ? "Loading..." : modelName}</Text>
                <Text style={styles.changeText}>(Tap to Change)</Text>
            </TouchableOpacity>

            <View style={styles.imageContainer}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.image} />
                ) : (
                    <View style={styles.placeholder}>
                        <Text style={styles.placeholderText}>No Image Selected</Text>
                    </View>
                )}
            </View>

            <View style={styles.controls}>
                <TouchableOpacity style={styles.button} onPress={pickImage}>
                    <Text style={styles.buttonText}>Select Photo</Text>
                </TouchableOpacity>

                {image && !analyzing && !result && (
                    <TouchableOpacity style={[styles.button, styles.analyzeBtn]} onPress={analyzeImage}>
                        <Text style={styles.buttonText}>Analyze</Text>
                    </TouchableOpacity>
                )}
            </View>

            {analyzing && (
                <View style={styles.resultContainer}>
                    <ActivityIndicator size="large" color="#9C27B0" />
                    <Text style={styles.analyzingText}>Running analysis with {modelName}...</Text>
                </View>
            )}

            {result && (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultTitle}>Analysis Result</Text>
                    <Text style={styles.resultText}>Condition: <Text style={styles.bold}>{result.condition}</Text></Text>
                    <Text style={styles.resultText}>Confidence: <Text style={styles.bold}>{result.confidence}</Text></Text>
                    <Text style={styles.modelNote}>Analyzed using: {result.modelUsed}</Text>
                    <Text style={styles.disclaimer}>*This is a preliminary analysis. Please consult a dermatologist for a professional diagnosis.</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#9C27B0',
    },
    modelSelector: {
        width: '100%',
        padding: 10,
        backgroundColor: '#F3E5F5',
        borderRadius: 10,
        marginBottom: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E1BEE7',
    },
    modelLabel: {
        fontSize: 12,
        color: '#666',
    },
    modelValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#7B1FA2',
        marginVertical: 2,
    },
    changeText: {
        fontSize: 10,
        color: '#aaa',
    },
    imageContainer: {
        width: '100%',
        height: 300,
        marginBottom: 20,
        borderRadius: 15,
        overflow: 'hidden',
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        alignItems: 'center',
    },
    placeholderText: {
        color: '#aaa',
    },
    controls: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#2196F3',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
    },
    analyzeBtn: {
        backgroundColor: '#9C27B0',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    resultContainer: {
        width: '100%',
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 15,
        alignItems: 'center',
        elevation: 2,
    },
    analyzingText: {
        marginTop: 10,
        color: '#666',
    },
    resultTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    resultText: {
        fontSize: 18,
        marginBottom: 5,
    },
    bold: {
        fontWeight: 'bold',
        color: '#333',
    },
    modelNote: {
        fontSize: 12,
        color: '#7B1FA2',
        marginTop: 5,
        fontStyle: 'italic',
    },
    disclaimer: {
        marginTop: 15,
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
    },
});

# ChatbotScreen.js — Gist-style snapshot

Below is the complete `ChatbotScreen.js` component as found in the repo, plus a short notes section about running and potential gaps.

---

```javascript
import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export default function ChatbotScreen() {
    const [messages, setMessages] = useState([
        { id: '1', text: 'Hello! I am your LifeGuard Medical Assistant. I can help with general advice on First Aid, Symptoms, or Wellness. How can I help?', sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState('');

    const flatListRef = useRef();

    const SUGGESTED = ["I have a headache", "Treat a burn", "CPR Instructions", "Fever advice", "Fracture"];

    const sendMessage = (text = inputText) => {
        if (text.trim() === '') return;

        const userMsg = { id: Date.now().toString(), text, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');

        // Simulate API Response with smarter logic
        setTimeout(() => {
            const botResponse = getBotResponse(text);
            setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: botResponse, sender: 'bot' }]);
        }, 800);
    };

    const getBotResponse = (text) => {
        const lower = text.toLowerCase();

        // Emergency Keywords
        if (lower.includes('chest pain') || lower.includes('heart attack'))
            return "⚠️ ALERT: Chest pain can be serious. Call Emergency Services immediately. Have the person sit down, rest, and try to keep them calm.";
        if (lower.includes('choking'))
            return "⚠️ ALERT: If they cannot breathe, perform the Heimlich maneuver immediately. Stand behind them, wrap arms around wait, and thrust inward and upward.";
        if (lower.includes('bleeding') || lower.includes('cut'))
            return "Apply direct pressure to the wound with a clean cloth. Elevate the injury if possible. If bleeding doesn't stop, seek medical help.";

        // General Advice
        if (lower.includes('headache')) return "Hydrate and rest in a dark room. You can take over-the-counter pain relief (Paracetamol/Ibuprofen) if not allergic.";
        if (lower.includes('fever')) return "Stay hydrated. Rest. If temperature exceeds 39°C (102°F) or lasts more than 3 days, see a doctor.";
        if (lower.includes('burn')) return "Run cool (not cold) water over the burn for 20 mins. Cover with plastic wrap or sterile bandage. Do NOT use ice or butter.";
        if (lower.includes('cpr')) return "CPR Basics: Push hard and fast in the center of the chest (100-120 beats/min). Tilt head back to open airway. Give 2 rescue breaths after 30 compressions.";
        if (lower.includes('fracture') || lower.includes('broken')) return "Immobilize the injured area. Do not try to realign the bone. Apply an ice pack wrapped in cloth to reduce swelling. Go to the hospital.";
        if (lower.includes('stomach') || lower.includes('pain')) return "Stomach pain can have many causes. Avoid solid food for a few hours. Sip water or ginger tea. If pain is severe or right-sided, seek help.";

        return "I am an AI assistant for general advice. I suggest consulting a doctor for a proper diagnosis. Try asking about 'Burns', 'Fever', or 'CPR'.";
    };

    const renderItem = ({ item }) => (
        <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
            <Text style={[styles.messageText, item.sender === 'user' ? styles.userText : styles.botText]}>
                {item.text}
            </Text>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={100}
        >
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
            />

            {/* Quick Chips */}
            <View style={{ height: 50 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
                    {SUGGESTED.map((chip, index) => (
                        <TouchableOpacity key={index} style={styles.chip} onPress={() => sendMessage(chip)}>
                            <Text style={styles.chipText}>{chip}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholder="Type your symptoms..."
                />
                <TouchableOpacity style={styles.sendButton} onPress={() => sendMessage()}>
                    <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
    },
    listContent: {
        padding: 20,
        paddingBottom: 20,
    },
    messageBubble: {
        maxWidth: '85%',
        padding: 15,
        borderRadius: 20,
        marginBottom: 10,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: '#2196F3',
        borderBottomRightRadius: 5,
    },
    botBubble: {
        alignSelf: 'flex-start',
        backgroundColor: '#fff',
        borderBottomLeftRadius: 5,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    messageText: {
        fontSize: 16,
        lineHeight: 22,
    },
    userText: {
        color: '#fff',
    },
    botText: {
        color: '#333',
    },
    chipContainer: {
        paddingHorizontal: 10,
        marginBottom: 10,
    },
    chip: {
        backgroundColor: '#e3f2fd',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#2196F3',
    },
    chipText: {
        color: '#2196F3',
        fontWeight: 'bold',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        backgroundColor: '#fff',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
    },
    input: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginRight: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#eee',
    },
    sendButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
    },
    sendButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
```

---

**Notes / Run guidance**

- This file is a standalone React Native functional component (`ChatbotScreen.js`). It does not require external API keys — responses are simulated in `getBotResponse()`.
- To run it in the app: ensure the component is exported and used by a navigator (e.g., included in your screen stack). Then run your React Native / Expo project as usual:

```bash
# If using Expo
npm install
expo start

# Or with React Native CLI
npm install
npx react-native run-android
npx react-native run-ios
```

- Potential minor issues to consider:
  - `flatListRef.current` may be undefined on first render; consider guarding the call in `onContentSizeChange` like `flatListRef.current?.scrollToEnd(...)`.
  - `KeyboardAvoidingView` offsets may need tuning per screen.
  - The bot responses are static and for basic advice only — replace with API calls if you want dynamic responses.

If you want, I can:
- Patch the component to add the safe-guard for `flatListRef.current` and auto-scroll on new messages.
- Create a real GitHub Gist and paste this content there.

---

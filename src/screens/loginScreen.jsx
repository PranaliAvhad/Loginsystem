import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { sendOtp } from "../api/authApi";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");

    const handleSendOtp = async () => {
        const res = await sendOtp(email);
        if (res.success) {
            alert("OTP Sent!");
            navigation.navigate("OtpScreen", { email });
        } else {
            alert(res.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login with Email</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
            />

            <Button title="Send OTP" onPress={handleSendOtp} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 22, marginBottom: 20, textAlign: "center" },
    input: {
        borderWidth: 1,
        padding: 12,
        marginBottom: 20,
        borderRadius: 5,
    },
});

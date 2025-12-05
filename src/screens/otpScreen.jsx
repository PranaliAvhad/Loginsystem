import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { verifyOtp } from "../api/authApi";

export default function OtpScreen({ route, navigation }) {
    const { email } = route.params;
    const [otp, setOtp] = useState("");

    const handleVerify = async () => {
        const res = await verifyOtp(email, otp);

        if (res.success) {
            alert("OTP Verified!");
            navigation.replace("HomeScreen");
        } else {
            alert(res.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter OTP</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter 6-digit OTP"
                keyboardType="numeric"
                value={otp}
                onChangeText={setOtp}
            />

            <Button title="Verify OTP" onPress={handleVerify} />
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

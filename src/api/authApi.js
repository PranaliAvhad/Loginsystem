export const sendOtp = async (email) => {
    console.log('received with email', email)
    try {
        const res = await fetch("https://www.lbportal.binarylogix.in/api/otp/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        return await res.json();
    } catch (error) {
        return { success: false, message: "Network Error" };
    }
};

export const verifyOtp = async (email, otp) => {
    try {
        const res = await fetch("https://www.lbportal.binarylogix.in/api/otp/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp }),
        });

        return await res.json();
    } catch (error) {
        return { success: false, message: "Network Error" };
    }
};

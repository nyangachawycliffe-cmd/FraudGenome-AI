function analyzeMessage() {
    let text = document.getElementById("message").value.toLowerCase();

    let result = "";

    if (
        text.includes("password") ||
        text.includes("mpesa") ||
        text.includes("bank") ||
        text.includes("send money") ||
        text.includes("urgent") ||
        text.includes("verify") ||
        text.includes("winner") ||
        text.includes("lottery")
    ) {
        result = "⚠️ HIGH RISK\n\nThis message contains words commonly used in scams. Never send money or share your personal information.";
    } else {
        result = "✅ LOW RISK\n\nNo common scam keywords were detected. Always stay cautious.";
    }

    document.getElementById("result").innerText = result;
}
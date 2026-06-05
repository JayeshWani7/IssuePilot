const crypto = require("crypto");

// Configuration
const WEBHOOK_URL = "http://localhost:3000/api/webhooks/github";
const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET || "super_secret_webhook_key_here";

// Mock payload matching a GitHub App 'issues.opened' event
const mockPayload = {
  action: "opened",
  issue: {
    number: 42,
    title: "Implement Redis caching for session storage",
    body: "Improve application performance by storing user sessions in Redis.",
  },
  repository: {
    name: "IssuePilot-Test",
    owner: {
      login: "test-owner",
    },
  },
  installation: {
    id: 12345678,
  },
};

const payloadString = JSON.stringify(mockPayload);

// Generate valid signature header
const hmac = crypto.createHmac("sha256", WEBHOOK_SECRET);
const signature = "sha256=" + hmac.update(payloadString).digest("hex");

async function sendMockWebhook() {
  console.log(`Sending mock webhook to ${WEBHOOK_URL}...`);
  console.log(`Using Signature: ${signature}`);
  console.log(`Payload content: ${payloadString.substring(0, 150)}...\n`);

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-github-event": "issues",
        "x-hub-signature-256": signature,
      },
      body: payloadString,
    });

    const data = await response.text();
    console.log(`Status Code: ${response.status}`);
    console.log(`Headers:`, Object.fromEntries(response.headers.entries()));
    console.log(`Response Body:`);
    try {
      console.log(JSON.stringify(JSON.parse(data), null, 2));
    } catch {
      console.log(data);
    }
  } catch (error) {
    console.error("Error sending mock webhook:", error);
  }
}

sendMockWebhook();

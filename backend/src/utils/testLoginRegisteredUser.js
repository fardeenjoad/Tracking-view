// Test logging in with the newly registered user
const http = require("http");

// Login data
const postData = JSON.stringify({
  email: "fardeenjoad313@gmail.com",
  password: "11223344",
});

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/api/auth/login",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(postData),
  },
};

const req = http.request(options, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    console.log("Status Code:", res.statusCode);
    console.log("Response:", data);

    try {
      const jsonData = JSON.parse(data);
      if (jsonData.success) {
        console.log("✅ Login successful!");
        console.log("User:", jsonData.data.user.name);
        console.log("Email:", jsonData.data.user.email);
        console.log("Role:", jsonData.data.user.role);
        console.log(
          "Token (first 20 chars):",
          jsonData.data.token.substring(0, 20) + "..."
        );
      } else {
        console.log("❌ Login failed:", jsonData.message);
      }
    } catch (error) {
      console.log("Error parsing response:", error);
    }
  });
});

req.on("error", (error) => {
  console.error("Request error:", error);
});

req.write(postData);
req.end();

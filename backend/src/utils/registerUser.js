// Register a new user through the API
const http = require("http");

// User data
const postData = JSON.stringify({
  name: "Fardeen Joad",
  email: "fardeenjoad313@gmail.com",
  password: "11223344",
  role: "admin",
  phone: "+91 98765 43210",
});

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/api/auth/register",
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
        console.log("✅ Registration successful!");
        console.log("User:", jsonData.data.user.name);
        console.log("Email:", jsonData.data.user.email);
        console.log("Role:", jsonData.data.user.role);
        console.log(
          "Token (first 20 chars):",
          jsonData.data.token.substring(0, 20) + "..."
        );
      } else {
        console.log("❌ Registration failed:", jsonData.message);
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

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

async function testApi() {
  try {
    console.log("Testing API login with default admin credentials...");

    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "admin@cafe.com",
        password: "admin123",
      }),
    });

    const data = await response.json();
    console.log("Response status:", response.status);
    console.log("Response data:", JSON.stringify(data, null, 2));

    if (data.success) {
      console.log("Login successful!");
      console.log("Token:", data.data.token);
    } else {
      console.log("Login failed:", data.message);
    }
  } catch (error) {
    console.error("Test failed:", error.message);
  }
}

testApi();

import React, { useState } from "react";

const ConnectionTest: React.FC = () => {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const testConnection = async () => {
    setLoading(true);
    setResult("Testing connection...");

    try {
      // Test health endpoint
      const healthResponse = await fetch("/health");
      const healthData = await healthResponse.json();
      setResult(`Health check: ${JSON.stringify(healthData)}\n`);

      // Test API endpoint
      const apiResponse = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "test@example.com",
          password: "test123",
        }),
      });

      const apiData = await apiResponse.json();
      setResult((prev) => prev + `API test: ${JSON.stringify(apiData)}\n`);

      setResult((prev) => prev + "Connection test completed successfully!");
    } catch (error: any) {
      setResult(`Connection test failed: ${error.message}`);
      console.error("Connection test failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Frontend-Backend Connection Test
      </h1>
      <button
        onClick={testConnection}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        {loading ? "Testing..." : "Test Connection"}
      </button>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <pre>{result}</pre>
      </div>
    </div>
  );
};

export default ConnectionTest;

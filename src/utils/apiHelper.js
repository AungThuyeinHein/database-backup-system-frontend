// Helper functions for API integration

export const handleApiError = (error) => {
  if (error.name === "TypeError" && error.message.includes("fetch")) {
    return "Network error. Please check if the backend server is running.";
  }

  if (error.message.includes("404")) {
    return "API endpoint not found. Please check the server configuration.";
  }

  if (error.message.includes("500")) {
    return "Server error. Please try again later.";
  }

  return error.message || "An unexpected error occurred";
};

export const logApiCall = (method, url, data = null) => {
  console.log(`🔄 API Call: ${method} ${url}`);
  if (data) {
    console.log("📤 Request Body:", data);
  }
};

export const logApiResponse = (response, data) => {
  console.log(`✅ API Response: ${response.status}`);
  console.log("📥 Response Data:", data);
};

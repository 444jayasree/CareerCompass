
const API_BASE_URL = "http://localhost:8080/api";

async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof TypeError) {
      throw new Error(
        "Cannot connect to server. Please check your backend."
      );
    }

    throw error;
  }
}

export function getCareers() {
  return apiRequest("/careers");
}

export function getCareerRecommendations(education, interest, skills) {
  return apiRequest("/career-matcher/recommendations", {
    method: "POST",
    body: JSON.stringify({
      education,
      interest,
      skills,
    }),
  });
}

export function sendChatMessage(message) {
  return apiRequest("/chat", {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}

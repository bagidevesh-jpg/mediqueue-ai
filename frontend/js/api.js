const API_URL = "http://127.0.0.1:8000/analyze";

async function submitPatientData(payload) {

  window.displayLoadingScreen();

  try {

    console.log("Sending payload:", payload);

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    console.log("Backend response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Backend error:", errorText);

      throw new Error(errorText || "Backend error");
    }

    const result = await response.json();

    console.log("AI result:", result);

    window.displayResultFromBackend(result);

  } catch (error) {

    console.error("Fetch error:", error);

    alert("Analysis failed. Check backend terminal and browser console.");

    window.displayResultFromBackend({
      riskLevel: "Error",
      recommendedDepartment: "N/A",
      explanation: "Unable to complete analysis. Please check backend server.",
      action: "Make sure FastAPI is running on http://127.0.0.1:8000",
      priorityStatus: "N/A",
      emergencyAlertSent: false,
      treatmentOption: "N/A"
    });
  }
}
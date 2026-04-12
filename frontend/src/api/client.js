import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const api = {
    // Medications
    getMedications: () => apiClient.get("/medications"),
    createMedication: (data) => apiClient.post("/medications", data),
    deleteMedication: (id) => apiClient.delete(`/medications/${id}`),

    // Symptom Logs
    getLogs: () => apiClient.get("/logs"),
    createLog: (data) => apiClient.post("/logs", data),

    // AI Chat
    chatWithAI: (message) => apiClient.post("/chat", { message }),
};

export default apiClient;

import api from "./api.js";

// Create Interview
const createInterview = async (data) => {
    const response = await api.post("/interviews", data);
    return response.data;
};

// Get All Interviews
const getAllInterviews = async () => {
    const response = await api.get("/interviews");
    return response.data;
};

// Get Interview By ID
const getInterviewById = async (id) => {
    const response = await api.get(`/interviews/${id}`);
    return response.data;
};

// Update Interview
const updateInterview = async (id, data) => {
    const response = await api.put(`/interviews/${id}`, data);
    return response.data;
};

// Delete Interview
const deleteInterview = async (id) => {
    const response = await api.delete(`/interviews/${id}`);
    return response.data;
};

// Generate AI Questions
const generateQuestions = async (id) => {
    const response = await api.post(`/interviews/${id}/generate`);
    return response.data;
};

// Start Interview
const startInterview = async (id) => {
    const response = await api.post(`/interviews/${id}/start`);
    return response.data;
};

// Submit Interview
const submitInterview = async (id, answers) => {
    const response = await api.post(
        `/interviews/${id}/submit`,
        {
            answers,
        }
    );

    return response.data;
};

// Evaluate Interview
const evaluateInterview = async (id) => {
    const response = await api.post(`/interviews/${id}/evaluate`);
    return response.data;
};

export default {
    createInterview,
    getAllInterviews,
    getInterviewById,
    updateInterview,
    deleteInterview,
    generateQuestions,
    startInterview,
    submitInterview,
    evaluateInterview,
};
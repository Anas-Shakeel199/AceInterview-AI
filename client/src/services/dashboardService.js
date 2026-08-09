import api from "./api.js";

// Dashboard Statistics
const getDashboardStats = async () => {
    const response = await api.get("/dashboard/stats");
    return response.data;
};

// Recent Interviews
const getRecentInterviews = async () => {
    const response = await api.get("/dashboard/recent");
    return response.data;
};

export default {
    getDashboardStats,
    getRecentInterviews,
};
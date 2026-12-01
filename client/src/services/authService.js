import api from "./api.js";

const login = async (data) => {
    const response = await api.post("/auth/login",data)
    return response.data
}

const register = async (data) => {
    const response = await api.post("/auth/register", data)
    return response.data
}

const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};

const logout = async () => {
    const response = await api.post("/auth/logout")
    return response.data
}

const forgotPassword = async (email) => {
    const response = await api.post("/auth/forgot-password", {
        email,
    });

    return response.data;
};

const resetPassword = async (data) => {
    const response = await api.post("/auth/reset-password", data);

    return response.data;
};

const updateProfile = async (data) => {
    const response = await api.patch("/auth/profile", data);

    return response.data;
};

const googleLogin = async (idToken) => {
    const response = await api.post("/auth/google", {
        idToken,
    });

    return response.data;
};

export default {
    login,
    register,
    getCurrentUser,
    googleLogin,
    logout,
    forgotPassword,
    resetPassword,
    updateProfile,
};
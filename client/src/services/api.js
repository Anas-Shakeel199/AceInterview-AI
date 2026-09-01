import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,

    headers: {
        "Content-Type": "application/json",
    },
});

let isRefreshing = false;

let failedQueue = [];

const processQueue = (error) => {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve();
        }
    });

    failedQueue = [];
};

// ==========================================
// Response Interceptor
// ==========================================

api.interceptors.response.use(
    (response) => {
        return response;
    },

    async (error) => {
        const originalRequest = error.config;

        // ------------------------------------------
        // Only handle 401
        // ------------------------------------------

        if (
            error.response?.status !== 401 ||
            originalRequest._retry
        ) {
            return Promise.reject(error);
        }

        // ------------------------------------------
        // Don't refresh these auth endpoints
        // ------------------------------------------

        const requestUrl = originalRequest.url || "";

        if (
            requestUrl.includes("/auth/login") ||
            requestUrl.includes("/auth/register") ||
            requestUrl.includes("/auth/refresh-token") ||
            requestUrl.includes("/auth/logout")
        ) {
            return Promise.reject(error);
        }

        // ------------------------------------------
        // If refresh already running
        // ------------------------------------------

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({
                    resolve,
                    reject,
                });
            }).then(() => {
                return api(originalRequest);
            });
        }

        // ------------------------------------------
        // Start refresh
        // ------------------------------------------

        originalRequest._retry = true;
        isRefreshing = true;

        try {
            await api.post("/auth/refresh-token");

            // New accessToken cookie has now been set
            // by backend.

            processQueue(null);

            return api(originalRequest);
        } catch (refreshError) {
            processQueue(refreshError);

            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    }
);

export default api;
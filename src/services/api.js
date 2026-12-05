import axios from "axios";

const API_URL = "http://localhost:3000/api";

const api = axios.create({
    withCredentials : true,
    baseURL : API_URL,
    header : {
        "Content-Type" : "application/json"
    }
});

// Auth API
export const authAPI = {
     register : (userData) => api.post("/auth/register", userData),
     login : (userData) => api.post("/auth/login", userData),
     logout : () => api.post("/auth/logout"),
     getMe : () => api.get("/auth/me"),
};

// Resume API
export const resumeAPI = {
     getAll : () => api.get("/resumes"),
     getOne : (id) => api.get(`/resumes/${id}`),
     create : (data) => api.post("/resumes", data),
     update : (id, data) => api.put(`/resumes/${id}`, data),
     delete : (id) => api.delete(`/resumes/${id}`), 
};

// Template API
export const templateAPI = {
     getAll : () => api.get("/templates"),
     getOne : (id) => api.get(`/templates/${id}`),
};

export default api;
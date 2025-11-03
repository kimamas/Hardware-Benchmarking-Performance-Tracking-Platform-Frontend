import axios from "axios";
import TokenManager from "./TokenManager";

const GPU_BASE_URL = "http://localhost:8080/gpu";

const apiClientGpu = axios.create({
    baseURL: GPU_BASE_URL,
});

apiClientGpu.interceptors.request.use(
    (config) => {
        const token = TokenManager.getAccessToken();
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const GpuAPI = {
    getGPUs: () => axios.get(`${GPU_BASE_URL}`)
        .then(response => response.data),
    getGPU: (id) => apiClientGpu.get (`/${id}`)
        .then(response => response.data),
    createGPU: (gpu) => apiClientGpu.post("", gpu)
        .then(response => response.data),
    updateGPU: (id, gpu) => apiClientGpu.put (`/${id}`, gpu)
        .then(response => response.data),
    deleteGPU: (id) => apiClientGpu.delete (`/${id}`)
        .then(response => response.data)
};

export default GpuAPI;
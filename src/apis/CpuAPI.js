import axios from "axios";
import TokenManager from "./TokenManager";

const CPU_BASE_URL = "http://localhost:8080/cpu";

const apiClientCpu = axios.create({
    baseURL: CPU_BASE_URL,
});

apiClientCpu.interceptors.request.use(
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

const CpuAPI = {
    getCPUs: () => axios.get(`${CPU_BASE_URL}`)
        .then(response => response.data),
    getCPU: (id) => apiClientCpu.get (`/${id}`)
        .then(response => response.data),
    createCPU: (cpu) => apiClientCpu.post("", cpu)
        .then(response => response.data),
    updateCPU: (id, cpu) => apiClientCpu.put(`/${id}`, cpu)
        .then(response => response.data),
    deleteCPU: (id) => apiClientCpu.delete(`/${id}`)
        .then(response => response.data)
};

export default CpuAPI;
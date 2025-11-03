import axios from "axios";
import TokenManager from "./TokenManager";

const RAM_BASE_URL = "http://localhost:8080/ram";

const apiClientRam = axios.create({
    baseURL: RAM_BASE_URL,
});

apiClientRam.interceptors.request.use(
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

const RamAPI = {
    getRAMs: () => axios.get(`${RAM_BASE_URL}`)
        .then(response => response.data),
    getRAM: (id) => apiClientRam.get (`/${id}`)
        .then(response => response.data),
    createRAM: (ram) => apiClientRam.post("", ram)
        .then(response => response.data),
    updateRAM: (id, ram) => apiClientRam.put (`/${id}`, ram)
        .then(response => response.data),
    deleteRAM: (id) => apiClientRam.delete (`/${id}`)
        .then(response => response.data)
};

export default RamAPI;
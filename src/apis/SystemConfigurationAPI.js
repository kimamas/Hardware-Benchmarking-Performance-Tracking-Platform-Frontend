import axios from "axios";
import TokenManager from "./TokenManager";

const CONF_BASE_URL = "http://localhost:8080/configuration";

const configurationClientRam = axios.create({
    baseURL: CONF_BASE_URL,
});

configurationClientRam.interceptors.request.use(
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

const SystemConfigurationAPI = {
    getConfiguration: (id) => configurationClientRam.get (`/user/${id}`)
        .then(response => response.data),
    updateConfiguration: (id, configuration) => configurationClientRam.post (`/user/${id}`, configuration)
        .then(response => response.data)
};

export default SystemConfigurationAPI;
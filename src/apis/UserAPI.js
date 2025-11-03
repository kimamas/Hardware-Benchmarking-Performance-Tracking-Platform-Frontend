import axios from "axios";
import TokenManager from "./TokenManager";

const USER_BASE_URL = "http://localhost:8080/user";

const apiClientUser = axios.create({
    baseURL: USER_BASE_URL,
});

apiClientUser.interceptors.request.use(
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

const UserAPI = {
    getUsers: () => apiClientUser.get ()
        .then(response => response.data),
    getUser: (id) => apiClientUser.get (`/${id}`)
        .then(response => response.data),
    createUser: (user) => apiClientUser.post("", user)
        .then(response => response.data),
    updateUser: (id, user) => apiClientUser.put(`/${id}`, user)
        .then(response => response.data),
    deleteUser: (id) => apiClientUser.delete(`/${id}`)
        .then(response => response.data)
};

export default UserAPI;
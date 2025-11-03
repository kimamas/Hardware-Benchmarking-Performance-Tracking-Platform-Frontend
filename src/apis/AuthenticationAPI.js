import axios from "axios";

const LOGIN_URL = "http://localhost:8080/login";

const AuthenticationAPI = {
    login: async (request) => {
        try {
            const response = await axios.post(LOGIN_URL, request);
            return response.data.token;
        } catch (error) {
            throw error; 
        }
    },
};

export default AuthenticationAPI;
import { jwtDecode } from 'jwt-decode';

const TokenManager = {
    getAccessToken: () => {
        const token = localStorage.getItem("accessToken");
        return token;
    },
    getClaims: () => {
        const token = localStorage.getItem("accessToken");
        if (!token) return undefined;
        try {
            return jwtDecode(token);
        } catch (error) {
            console.error("Failed to decode token:", error);
            return undefined;
        }
    },
    
    setAccessToken: (token) => {
        console.log("Setting token in localStorage:", token);
        localStorage.setItem("accessToken", token);
        try {
            const claims = jwtDecode(token);
            return claims;
        } catch (error) {
            console.error("Invalid token, failed to decode claims:", error);
            return null;
        }
    },
    
    clear: () => {
        console.log("Clearing localStorage");
        localStorage.removeItem("accessToken");
    }
    
}

export default TokenManager;
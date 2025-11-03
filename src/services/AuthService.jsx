import {jwtDecode} from "jwt-decode";
import TokenManager from "../apis/TokenManager";

const isAuthenticated = () => {
  const token = TokenManager.getAccessToken();
  if (!token) return false;

  try {
    const { exp } = jwtDecode(token);
    if (Date.now() >= exp * 1000) return false;
    return true;
  } catch (err) {
    return false;
  }
};

const hasRole = (role) => {
    const token = TokenManager.getAccessToken();
    if (!token) return false;

  try {
    const { roles } = jwtDecode(token);
    return roles && roles.includes(role);
  } catch (err) {
    return false;
  }
};

export default {
  isAuthenticated,
  hasRole,
};

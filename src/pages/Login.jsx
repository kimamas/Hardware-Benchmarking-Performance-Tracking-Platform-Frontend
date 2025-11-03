import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthenticationAPI from "../apis/AuthenticationAPI";
import TokenManager from "../apis/TokenManager";
import LoginForm from "../components/LoginForm";
import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
import "./Login.css";
function Login({ setClaims }) {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { login } = useUser();
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        const claims = TokenManager.getClaims();
        if (claims) {
          setRedirect(true);
        }
      }, []);
    
      if (redirect) {
        return <Navigate to="/" replace />;
      }

    const userLogin = async (email, password) => {
        setLoading(true);
        try {
            const request = { email, password };
            const token = await AuthenticationAPI.login(request);
            toast.success("Login successful!");
            const claims = TokenManager.setAccessToken(token);
            setClaims(claims);
            login({ username: claims.username, roles: claims.roles });

            setTimeout(() => {
                navigate("/");
            }, 0);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed. Please try again."
            );
            console.error("Login error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container" style={{ width: "70vw"}}>
        <div className="login-wrapper">
            <h2>Login to Your Account</h2> 
            <LoginForm login={userLogin} loading={loading} />
        </div>
    </div>
    
    );
}

export default Login;

import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from "react-router-dom";
import { UserProvider, useUser } from "./context/UserContext";
import "./App.css";

import Unauthorized from "./context/Unathorized";
import TokenManager from "./apis/TokenManager";
import ProtectedRoute from "./context/ProtectedRoute";
import Hardware from "./pages/Hardware";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Benchmark from "./pages/Benchmark";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Registration from "./pages/Registration";

const AppContent = () => {
  const [showAdmin, setShowAdmin] = useState(false);
  const [claims, setClaims] = useState(null);

  useEffect(() => {
    const storedClaims = TokenManager.getClaims();
    setClaims(storedClaims || null);
  }, []);
  
  useEffect(() => {
    if (claims) {
      setShowAdmin(claims.roles?.includes("ROLE_ADMIN"));
    } else {
      setShowAdmin(false);
    }
  }, [claims]);

    const logout = () => {
      TokenManager.clear(); 
      setClaims(null);
      setShowAdmin(false);
    };

  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-expand navbar-dark bg-dark">
          <Link to={"/"} className="navbar-brand">
            Internet Benchmarking
          </Link>
          <div className="navbar-nav mr-auto">
            {showAdmin && (
              <li className="nav-item">
                <Link to={"/hardware"} className="nav-link">
                  Hardware
                </Link>
              </li>
            )}
          </div>
          <div className="navbar-nav ml-auto">
              <li className="nav-item">
                <Link to={"/benchmark"} className="nav-link">
                  Benchmark
                </Link>
              </li>
            </div>
          {claims ? (
            <div className="navbar-nav ml-auto">
              <li className="nav-item">
                <Link to={"/profile"} className="nav-link">
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <a href="/" className="nav-link" onClick={logout}>
                  LogOut
                </a>
              </li>
            </div>
          ) : (
            <div className="navbar-nav ml-auto">
              <li className="nav-item">
                <Link to={"/login"} className="nav-link">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/registration"} className="nav-link">
                  Registration
                </Link>
              </li>
            </div>
            
          )}
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setClaims={setClaims} />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/benchmark" element={<Benchmark />} />
          <Route 
            path="/hardware" 
            element={
            <ProtectedRoute roles={["ROLE_ADMIN"]}>
              <Hardware />
              </ProtectedRoute>
          } 
          />
          <Route 
            path="/profile" 
            element={
            <ProtectedRoute roles={["ROLE_USER"]}>
              <Profile />
              </ProtectedRoute>
          } 
          />
          <Route path="/unauthorized" element={<Unauthorized />} />;
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  );
};

const App = () => (
  <UserProvider>
    <AppContent />
  </UserProvider>
);

export default App;

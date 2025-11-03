// src/pages/RegistrationPage.jsx
import React, {useState} from "react";
import RegistrationForm from "../components/RegistrationForm";
import { useNavigate } from "react-router-dom";
import UserAPI from "../apis/UserAPI";
import { toast } from "react-toastify";
import "./Registration.css";
const Registration = () => {
  const navigate = useNavigate();
const [loading, setLoading] = useState(false);

  const onSuccess = () => {
    navigate("/login"); 
  };

  const GenerateRandomAvatar = (username) =>{
    const sets = ["set1", "set2", "set3", "set4", "set5"];
    const randomIndex = Math.floor(Math.random() * sets.length);
    const set = sets[randomIndex];
    return `https://robohash.org/${username}?set=${set}`;
  };

  const userRegistration = async (formData) => {
    setLoading(true);

    const payload = {
        ...formData,
        admin: false, // Default admin to false
        avatarUrl: GenerateRandomAvatar(formData.username), // Provide a default avatar URL or handle it appropriately
      };

    try {
        console.log(payload);
      await UserAPI.createUser(payload);
      toast.success("Registration successful!");
      onSuccess();
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-page">
    <div className="form-container">
      <h2>Join Us</h2>
      <p>Register now and be part of the community!</p>
      <RegistrationForm registration={userRegistration} loading={loading} />
    </div>
  </div>
);
};

export default Registration;

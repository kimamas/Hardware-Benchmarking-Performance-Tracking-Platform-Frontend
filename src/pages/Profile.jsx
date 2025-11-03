import React, { useState, useEffect } from "react";
import TokenManager from "../apis/TokenManager";
import UserInfo from "../components/UserInfo";
import UserAPI from "../apis/UserAPI";
import { Navigate } from "react-router-dom";
import SystemConfiguration from "../components/SystemConfiguration";
import Spinner from "../components/Spinner";
const Profile = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  useEffect(() => {
    const claims = TokenManager.getClaims();
    if(!claims) return <Navigate to="/" replace />;
    getUser(claims.userId);
  }, []);

  const getUser = async (id) => {
    try {
      const user = await UserAPI.getUser(id);
      setUser(user);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching User:", error);
      setIsLoading(false);
    }
  };

  const handleConfigSave = async (config) => {
    try {
      await UserAPI.updateUserConfiguration(user.id, config);
      setUser({ ...user, configuration: config });
      setIsConfigModalOpen(false);
    } catch (error) {
      console.error("Error updating configuration:", error);
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <div className="container profile-body" style={{width:"70vw"}}>
      {user && (
        <div className="main-body">
          <div className="row gutters-sm">
            <div className="col-md-4 mb-3">
            <img id="profileImagePreview" src={user.avatarUrl}  alt="Profile" className="rounded-circle" width="300" />
            </div>
            <div className="col-md-8">
              <UserInfo user={user} />
              <button
                className="btn btn-primary mt-3"
                onClick={() => setIsConfigModalOpen(true)}
              >
                Edit System Configuration
              </button>
            </div>
          </div>
        </div>
      )}
      {isConfigModalOpen && (
        <SystemConfiguration
          userId={user.id}
          onClose={() => setIsConfigModalOpen(false)}
          onSave={handleConfigSave}
        />
      )}
    </div>
  );
};

export default Profile;

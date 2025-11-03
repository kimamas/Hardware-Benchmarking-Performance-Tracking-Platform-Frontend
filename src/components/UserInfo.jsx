import React from "react";

const UserInfo = ({ user }) => (
  <div className="card mb-3">
    <div className="card-body">
      <div className="row">
        <div className="col-sm-3">
          <h6 className="mb-0">Username</h6>
        </div>
        <div className="col-sm-9 text-secondary">{user.username}</div>
      </div>
      <hr />
      <div className="row">
        <div className="col-sm-3">
          <h6 className="mb-0">Email</h6>
        </div>
        <div className="col-sm-9 text-secondary">{user.email}</div>
      </div>
      <br></br>
    </div>
  </div>
);

export default UserInfo;

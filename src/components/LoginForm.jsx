import React, { useState } from "react";

function LoginForm({ login, loading }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        login(email, password);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="d-flex h-100">
                    <div
                        style={{ fontSize: "1.1rem" }}
                        className="col-6 mx-auto bottom-0 mt-5"
                    >
                        <div className="form-control p-5 pb-4" style={{ borderRadius: 35 }}>
                            <div className="row p-2">
                                <label>Email:</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                />
                            </div>
                            <div className="row p-2">
                                <label>Password:</label>
                                <input
                                    className="form-control"
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                />
                            </div>
                            <button
                                style={{
                                    borderRadius: 12,
                                    borderTopLeftRadius: 0,
                                    fontSize: "1.3rem",
                                }}
                                className="fw-bold w-50 mt-4 mx-auto d-block btn btn-primary"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default LoginForm;

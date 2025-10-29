import React from "react";
import { Link } from "react-router-dom";

class Login extends React.Component {
    render() {
        return (
            <div className="with-login">
                <div className="login-card">
                    {/* Logo */}
                    <div className="text-center mb-4 login-logo d-flex align-items-center justify-content-center">
                        <img src="admin/assets/img/logo-black.ico" alt="Logo" />
                        <span>Paycademy</span>
                    </div>
                    {/* Welcome Text */}
                    <h5 className="text-center mb-2">Welcome Back</h5>
                    <p className="text-center text-muted mb-4">Please login to your account</p>
                    {/* Login Form */}
                    <form id="loginForm" noValidate>
                        {/* Email */}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                <i className="fa-solid fa-envelope me-2 text-primary" />Email Address
                            </label>
                            <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
                            <div className="form-error" id="emailError">Please enter a valid email.</div>
                        </div>
                        {/* Password */}
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                <i className="fa-solid fa-lock me-2 text-primary" />Password
                            </label>
                            <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
                            <div className="form-error" id="passwordError">Password is required.</div>
                        </div>
                        {/* Forgot Password */}
                        <div className="mb-3 text-end">
                            <Link to="/forgot-password" className="forgot-password">Forgot Password?</Link>
                        </div>
                        {/* Login Button */}
                        <button type="submit" className="btn btn-primary w-100 btn-login">
                            <i className="fa-solid fa-right-to-bracket me-2" />Login
                        </button>
                    </form>
                </div>
            </div>
        )
    }
}

export default Login
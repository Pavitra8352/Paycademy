import React from "react";
import { Link } from "react-router-dom";

class ForgotPassword extends React.Component {
    render() {
        return (
            <div className="with-login">
                <div className="login-card">
                    {/* Logo */}
                    <div className="login-logo">
                        <img src="admin/assets/img/logo-black.ico" alt="Logo" />
                        <span>Paycademy</span>
                    </div>
                    {/* Heading */}
                    <div className="text-center">
                        <h5>Reset Your Password</h5>
                        <p className="text-muted mb-4">Enter your email to receive reset instructions</p>
                    </div>
                    {/* Forgot Password Form */}
                    <form id="forgotForm" noValidate>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label"><i className="fa-solid fa-envelope me-2 text-primary" />Email
                                address</label>
                            <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
                            <div className="form-error" id="emailError">Please enter a valid email.</div>
                        </div>
                        {/* Back to Login */}
                        <div className="back-link mb-3">
                            <Link to="/login"><i className="fa-solid fa-angle-left" /> Back to login</Link>
                        </div>
                        {/* Submit Button */}
                        <button type="submit" className="btn btn-primary w-100 btn-login">Submit</button>
                    </form>
                </div>
            </div>
        )
    }
}
export default ForgotPassword
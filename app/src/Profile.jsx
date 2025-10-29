import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Profile extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-user me-2" />My Profile</h4>
                    </div>
                    {/* Profile Card */}
                    <section className="card p-4 mb-4">
                        <div className="text-center mb-4">
                            <h5 className="mb-0">Pavitra</h5>
                            <small className="text-muted">Admin</small>
                        </div>
                        <hr />
                        {/* Account Details Form */}
                        <form>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-control" defaultValue="abc xyz" />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-control" defaultValue="abc@example.com" />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Phone</label>
                                    <input type="text" className="form-control" defaultValue="+91 xxxxxxxxxx" />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Role</label>
                                    <input type="text" className="form-control" defaultValue="Admin" disabled />
                                </div>
                            </div>
                            <div className="mt-3 text-end">
                                <button type="submit" className="btn btn-primary"><i className="fa-solid fa-save me-1" /> Save Changes</button>
                            </div>
                        </form>
                    </section>
                    {/* Change Password */}
                    <section className="card p-4">
                        <h6 className="mb-3"><i className="fa-solid fa-lock me-2" />Change Password</h6>
                        <form>
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <label className="form-label">Current Password</label>
                                    <input type="password" className="form-control" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">New Password</label>
                                    <input type="password" className="form-control" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Confirm Password</label>
                                    <input type="password" className="form-control" />
                                </div>
                            </div>
                            <div className="mt-3 text-end">
                                <button type="submit" className="btn btn-warning text-white"><i className="fa-solid fa-key me-1" /> Update Password</button>
                            </div>
                        </form>
                    </section>
                </main>
                <Footer />
            </div>
        )
    }
}

export default Profile
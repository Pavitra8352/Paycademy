import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class EditProfessor extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-pen me-2" />Edit Professor</h4>
                        <Link to="/Professor" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Professors
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" className="form-control" defaultValue="Dr. Rajesh Sharma" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Subject</label>
                                        <select className="form-select" required>
                                            <option selected>Mathematics</option>
                                            <option>Physics</option>
                                            <option>Chemistry</option>
                                            <option>Biology</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-control" defaultValue="rajesh@example.com" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Phone</label>
                                        <input type="tel" className="form-control" defaultValue="+91 9876543210" required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Address</label>
                                    <textarea className="form-control" rows={3} defaultValue={"123, MG Road, Delhi"} />
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn btn-primary me-2">
                                        <i className="fa-solid fa-save me-1" /> Save Changes
                                    </button>
                                    <button type="reset" className="btn btn-outline-secondary">
                                        <i className="fa-solid fa-rotate-left me-1" /> Reset
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }
}

export default EditProfessor
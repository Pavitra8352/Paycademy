import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddLecture extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-plus me-2" />Add Lecture</h4>
                        <Link to="/Lecture" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Lectures
                        </Link>
                    </div>
                    {/* Add Lecture Form */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">Lecture Title</label>
                                        <input type="text" className="form-control" placeholder="Enter lecture title" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">Subject</label>
                                        <select className="form-select">
                                            <option selected disabled>Choose subject...</option>
                                            <option value="math">Mathematics</option>
                                            <option value="physics">Physics</option>
                                            <option value="chemistry">Chemistry</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold">Professor</label>
                                        <select className="form-select">
                                            <option selected disabled>Choose professor...</option>
                                            <option value="rajesh">Dr. Rajesh Sharma</option>
                                            <option value="priya">Ms. Priya Singh</option>
                                        </select>
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-semibold">Date</label>
                                        <input type="date" className="form-control" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-semibold">Time</label>
                                        <input type="time" className="form-control" />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold">Description</label>
                                        <textarea className="form-control" rows={3} placeholder="Enter lecture details..." defaultValue={""} />
                                    </div>
                                </div>
                                <div className="d-flex justify-content-end mt-4">
                                    <button type="reset" className="btn btn-outline-secondary me-2">Reset</button>
                                    <button type="submit" className="btn btn-primary"><i className="fa-solid fa-save me-2" /> Save Lecture</button>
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

export default AddLecture
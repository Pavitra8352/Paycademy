import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddCourse extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-plus me-2" />Add New Course</h4>
                        <Link to="/Course" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" />Back to Courses
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="courseName" className="form-label fw-semibold">Course Name</label>
                                        <input type="text" className="form-control" id="courseName" placeholder="Enter course name" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="category" className="form-label fw-semibold">Category</label>
                                        <select className="form-select" id="category" required>
                                            <option value>Choose...</option>
                                            <option>Math</option>
                                            <option>Science</option>
                                            <option>Language</option>
                                            <option>Technology</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="duration" className="form-label fw-semibold">Duration</label>
                                        <input type="text" className="form-control" id="duration" placeholder="e.g. 3 Months" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="fee" className="form-label fw-semibold">Fee (₹)</label>
                                        <input type="number" className="form-control" id="fee" placeholder="Enter fee amount" required />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="description" className="form-label fw-semibold">Description</label>
                                        <textarea className="form-control" id="description" rows={4} placeholder="Brief course description..." defaultValue={""} />
                                    </div>
                                </div>
                                <div className="d-flex justify-content-end mt-4">
                                    <button type="reset" className="btn btn-light me-2"><i className="fa-solid fa-rotate-left me-2" />Reset</button>
                                    <button type="submit" className="btn btn-primary"><i className="fa-solid fa-save me-2" />Save
                                        Course</button>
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

export default AddCourse
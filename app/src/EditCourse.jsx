import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class EditCourse extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-pen me-2" />Edit Course</h4>
                        <Link to="/Course" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Courses
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form action="course.html" method="post">
                                <div className="mb-3">
                                    <label htmlFor="courseName" className="form-label">Course Name</label>
                                    <input type="text" className="form-control" id="courseName" name="courseName" defaultValue="Mathematics Basics" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="category" className="form-label">Category</label>
                                    <select className="form-select" id="category" name="category" required>
                                        <option selected>Math</option>
                                        <option>Science</option>
                                        <option>Language</option>
                                        <option>Computer</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="duration" className="form-label">Duration</label>
                                    <input type="text" className="form-control" id="duration" name="duration" defaultValue="3 Months" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="fee" className="form-label">Fee (₹)</label>
                                    <input type="number" className="form-control" id="fee" name="fee" defaultValue={5000} required />
                                </div>
                                <div className="text-end">
                                    <button type="submit" className="btn btn-success">
                                        <i className="fa-solid fa-save me-2" /> Update Course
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

export default EditCourse
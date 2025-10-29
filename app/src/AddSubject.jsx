import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddSubject extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0 fw-bold"><i className="fa-solid fa-plus me-2" />Add Subject</h4>
                        <Link to="/Subject" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Subjects
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="subjectName" className="form-label">Subject Name</label>
                                    <input type="text" className="form-control" id="subjectName" placeholder="Enter subject name" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="courseName" className="form-label">Course</label>
                                    <select className="form-select" id="courseName" required>
                                        <option selected disabled>Choose Course</option>
                                        <option>Mathematics Basics</option>
                                        <option>Science Fundamentals</option>
                                        <option>English Communication</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="professorName" className="form-label">Professor</label>
                                    <select className="form-select" id="professorName" required>
                                        <option selected disabled>Choose Professor</option>
                                        <option>Prof. Sharma</option>
                                        <option>Prof. Mehta</option>
                                        <option>Prof. Patel</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="subjectDuration" className="form-label">Duration</label>
                                    <input type="text" className="form-control" id="subjectDuration" placeholder="e.g. 1 Month, 6 Weeks" required />
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button type="reset" className="btn btn-outline-secondary me-2">Reset</button>
                                    <button type="submit" className="btn btn-primary"><i className="fa-solid fa-save me-2" />Save</button>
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

export default AddSubject
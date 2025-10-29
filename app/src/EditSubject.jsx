import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class EditSubject extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-pen me-2" />Edit Subject</h4>
                        <Link to="/Subject" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" />Back to Subjects
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="subjectName" className="form-label">Subject Name</label>
                                    <input type="text" className="form-control" id="subjectName" defaultValue="Algebra" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="course" className="form-label">Course</label>
                                    <select className="form-select" id="course" required>
                                        <option selected>Mathematics Basics</option>
                                        <option>Science Fundamentals</option>
                                        <option>English Communication</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="professor" className="form-label">Professor</label>
                                    <select className="form-select" id="professor" required>
                                        <option selected>Prof. Sharma</option>
                                        <option>Prof. Mehta</option>
                                        <option>Prof. Patel</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="duration" className="form-label">Duration</label>
                                    <input type="text" className="form-control" id="duration" defaultValue="1 Month" required />
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn btn-primary">
                                        <i className="fa-solid fa-check me-2" />Update Subject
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

export default EditSubject
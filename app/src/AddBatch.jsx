import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddBatch extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-plus me-2" />Add New Batch</h4>
                        <Link to="/Batch" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Batches
                        </Link>
                    </div>
                    {/* Add Batch Form */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="batchName" className="form-label">Batch Name</label>
                                    <input type="text" className="form-control" id="batchName" placeholder="Enter batch name" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="course" className="form-label">Course</label>
                                    <select id="course" className="form-select" required>
                                        <option selected disabled>Select course</option>
                                        <option>Mathematics</option>
                                        <option>Science</option>
                                        <option>English</option>
                                        <option>Computer Science</option>
                                    </select>
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="startDate" className="form-label">Start Date</label>
                                        <input type="date" className="form-control" id="startDate" required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="endDate" className="form-label">End Date</label>
                                        <input type="date" className="form-control" id="endDate" required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="students" className="form-label">Number of Students</label>
                                    <input type="number" className="form-control" id="students" min={1} placeholder="Enter number of students" required />
                                </div>
                                <div className="text-end">
                                    <button type="reset" className="btn btn-outline-secondary">Reset</button>
                                    <button type="submit" className="btn btn-primary">Save Batch</button>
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

export default AddBatch
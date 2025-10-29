import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class EditBatch extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-pen me-2" />Edit Batch</h4>
                        <Link to="/Batch" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" /> Back to Batches
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <form action="batch.html" method="post">
                                <div className="mb-3">
                                    <label htmlFor="batchName" className="form-label">Batch Name</label>
                                    <input type="text" className="form-control" id="batchName" name="batchName" defaultValue="Batch A" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="course" className="form-label">Course</label>
                                    <select className="form-select" id="course" name="course" required>
                                        <option selected>Mathematics</option>
                                        <option>Science</option>
                                        <option>English</option>
                                        <option>Computer Science</option>
                                    </select>
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="startDate" className="form-label">Start Date</label>
                                        <input type="date" className="form-control" id="startDate" name="startDate" defaultValue="2025-01-10" required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="endDate" className="form-label">End Date</label>
                                        <input type="date" className="form-control" id="endDate" name="endDate" defaultValue="2025-06-15" required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="students" className="form-label">Number of Students</label>
                                    <input type="number" className="form-control" id="students" name="students" defaultValue={30} min={1} required />
                                </div>
                                <div className="text-end">
                                    <button type="submit" className="btn btn-success">
                                        <i className="fa-solid fa-save me-2" /> Update Batch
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

export default EditBatch
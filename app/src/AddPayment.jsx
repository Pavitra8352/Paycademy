import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddPayment extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-plus me-2" />Add Payment</h4>
                        <Link to="/Payment" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-2" />Back to Payments
                        </Link>
                    </div>
                    {/* Add Payment Form */}
                    <section className="card p-4 shadow-sm">
                        <form>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Student Name</label>
                                    <input type="text" className="form-control" placeholder="Enter student name" required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Course</label>
                                    <select className="form-select" required>
                                        <option value disabled selected>Select course</option>
                                        <option>Web Development</option>
                                        <option>Data Science</option>
                                        <option>Design</option>
                                        <option>Marketing</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Amount (₹)</label>
                                    <input type="number" className="form-control" placeholder="Enter amount" required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Status</label>
                                    <select className="form-select" required>
                                        <option value disabled selected>Select status</option>
                                        <option value="Paid">Paid</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Overdue">Overdue</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Payment Date</label>
                                    <input type="date" className="form-control" required />
                                </div>
                            </div>
                            <div className="mt-4 text-end">
                                <button type="reset" className="btn btn-outline-secondary me-2">Reset</button>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fa-solid fa-check me-2" />Save Payment
                                </button>
                            </div>
                        </form>
                    </section>
                </main>
                <Footer />
            </div>
        )
    }
}

export default AddPayment
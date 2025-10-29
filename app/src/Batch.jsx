import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Batch extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-people-group me-2" />Batches</h4>
                        <Link to="/AddBatch" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" /> Add Batch
                        </Link>
                    </div>
                    {/* Batch Table */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-striped table-hover align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Batch Name</th>
                                        <th scope="col">Course</th>
                                        <th scope="col">Start Date</th>
                                        <th scope="col">End Date</th>
                                        <th scope="col">Students</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Batch A</td>
                                        <td>Mathematics</td>
                                        <td>2025-01-10</td>
                                        <td>2025-06-15</td>
                                        <td>30</td>
                                        <td>
                                            <Link to="/EditBatch" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    {/* More batches */}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }
}

export default Batch
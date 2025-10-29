import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Lecture extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-chalkboard-teacher me-2" />Lectures</h4>
                        <Link to="/AddLecture" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" /> Add Lecture
                        </Link>
                    </div>
                    {/* Example Table */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-striped align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Lecture Title</th>
                                        <th scope="col">Subject</th>
                                        <th scope="col">Professor</th>
                                        <th scope="col">Date</th>
                                        <th scope="col">Time</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Calculus Basics</td>
                                        <td>Mathematics</td>
                                        <td>Dr. Rajesh Sharma</td>
                                        <td>2025-08-12</td>
                                        <td>10:00 AM</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></button>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Newton’s Laws</td>
                                        <td>Physics</td>
                                        <td>Ms. Priya Singh</td>
                                        <td>2025-08-13</td>
                                        <td>2:00 PM</td>
                                        <td>
                                            <button className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></button>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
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

export default Lecture
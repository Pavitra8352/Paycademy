import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Professor extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-user-tie me-2" />Professors</h4>
                        <Link to="/AddProfessor" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" /> Add Professor
                        </Link>
                    </div>
                    {/* Example Table */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-striped align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Subject</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Phone</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Dr. Rajesh Sharma</td>
                                        <td>Mathematics</td>
                                        <td>rajesh@example.com</td>
                                        <td>+91 9876543210</td>
                                        <td>
                                            <Link to="/EditProfessor" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Ms. Priya Singh</td>
                                        <td>Physics</td>
                                        <td>priya@example.com</td>
                                        <td>+91 9876501234</td>
                                        <td>
                                            <Link to="/EditProfessor" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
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

export default Professor
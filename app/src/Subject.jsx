import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Subject extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-book-open me-2" />Subjects</h4>
                        <Link to="/AddSubject" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" />Add Subject
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-striped align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Subject Name</th>
                                        <th scope="col">Course</th>
                                        <th scope="col">Professor</th>
                                        <th scope="col">Duration</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Algebra</td>
                                        <td>Mathematics Basics</td>
                                        <td>Prof. Sharma</td>
                                        <td>1 Month</td>
                                        <td>
                                            <Link to="/EditSubject" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Physics Fundamentals</td>
                                        <td>Science Fundamentals</td>
                                        <td>Prof. Mehta</td>
                                        <td>1.5 Months</td>
                                        <td>
                                            <Link to="/EditSubject" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>Grammar &amp; Vocabulary</td>
                                        <td>English Communication</td>
                                        <td>Prof. Patel</td>
                                        <td>1 Month</td>
                                        <td>
                                            <Link to="/EditSubject" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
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
export default Subject
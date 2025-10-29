import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class Course extends React.Component {
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold"><i className="fa-solid fa-book me-2" />Courses</h4>
                        <Link to="/AddCourse" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" />Add Course
                        </Link>
                    </div>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <table className="table table-striped align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Course Name</th>
                                        <th scope="col">Category</th>
                                        <th scope="col">Duration</th>
                                        <th scope="col">Fee</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Mathematics Basics</td>
                                        <td>Math</td>
                                        <td>3 Months</td>
                                        <td>₹5000</td>
                                        <td>
                                            <Link to="/EditCourse" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Science Fundamentals</td>
                                        <td>Science</td>
                                        <td>4 Months</td>
                                        <td>₹6000</td>
                                        <td>
                                            <Link to="/EditCourse" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>English Communication</td>
                                        <td>Language</td>
                                        <td>2 Months</td>
                                        <td>₹4000</td>
                                        <td>
                                            <Link to="/EditCourse" className="btn btn-sm btn-warning"><i className="fa-solid fa-pen" /></Link>
                                            <button className="btn btn-sm btn-danger"><i className="fa-solid fa-trash" /></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main >
                <Footer />
            </div >
        )
    }
}
export default Course
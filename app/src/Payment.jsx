import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables)
class Payment extends React.Component {
    componentDidMount() {
        // Payments Chart
        new Chart(document.getElementById('paymentsChart'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Payments (₹)',
                    data: [50000, 60000, 55000, 65000, 70000, 80000],
                    backgroundColor: '#0d6efd'
                }]
            }
        });
    }
    render() {
        return (
            <div className="body">
                <Header />
                <Sidebar />
                <main className="content p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0"><i className="fa-solid fa-credit-card me-2" />Payments</h4>
                        <Link to="/AddPayment" className="btn btn-primary">
                            <i className="fa-solid fa-plus me-2" />Add Payment
                        </Link>
                    </div>
                    {/* Summary Cards */}
                    <section className="row g-3 mb-4">
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Total Payments</h6>
                                <p className="fs-4 fw-bold">₹3.5L</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Pending Payments</h6>
                                <p className="fs-4 fw-bold">₹25K</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Overdue Payments</h6>
                                <p className="fs-4 fw-bold">₹12K</p>
                            </div>
                        </div>
                    </section>
                    {/* Chart */}
                    <section className="card p-3 mb-4">
                        <h6 className="mb-3">Monthly Payments</h6>
                        <canvas id="paymentsChart" height={150} />
                    </section>
                    {/* Payment Table */}
                    <section className="card p-3">
                        <h6 className="mb-3">Payment Records</h6>
                        <div className="table-responsive">
                            <table className="table table-striped align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>#</th>
                                        <th>Student</th>
                                        <th>Course</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Rahul Sharma</td>
                                        <td>Web Development</td>
                                        <td>₹15,000</td>
                                        <td><span className="badge bg-success">Paid</span></td>
                                        <td>2025-08-01</td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Ananya Gupta</td>
                                        <td>Data Science</td>
                                        <td>₹18,000</td>
                                        <td><span className="badge bg-warning text-dark">Pending</span></td>
                                        <td>2025-08-03</td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>Vikram Singh</td>
                                        <td>Design</td>
                                        <td>₹12,000</td>
                                        <td><span className="badge bg-danger">Overdue</span></td>
                                        <td>2025-08-05</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        )
    }
}

export default Payment
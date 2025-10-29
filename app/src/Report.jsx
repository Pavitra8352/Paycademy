import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
class Report extends React.Component {
    componentDidMount() {
        // Revenue Over Time Chart
        new Chart(document.getElementById('revenueOverTimeChart'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [30000, 45000, 40000, 50000, 60000, 75000],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13, 110, 253, 0.2)',
                    fill: true,
                    tension: 0.3
                }]
            }
        });

        // Enrollments Over Time Chart
        new Chart(document.getElementById('enrollmentsOverTimeChart'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Enrollments',
                    data: [120, 150, 140, 160, 180, 200],
                    borderColor: '#198754',
                    backgroundColor: 'rgba(25, 135, 84, 0.2)',
                    fill: true,
                    tension: 0.3
                }]
            }
        });

        // Expenses Over Time Chart
        new Chart(document.getElementById('expensesOverTimeChart'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Expenses (₹)',
                    data: [20000, 25000, 22000, 28000, 30000, 35000],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.2)',
                    fill: true,
                    tension: 0.3
                }]
            }
        });

        // Profit Over Time Chart
        new Chart(document.getElementById('profitOverTimeChart'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Profit (₹)',
                    data: [10000, 20000, 18000, 22000, 30000, 40000],
                    borderColor: '#ffc107',
                    backgroundColor: 'rgba(255, 193, 7, 0.2)',
                    fill: true,
                    tension: 0.3
                }]
            }
        });

        // Course Popularity Chart
        new Chart(document.getElementById('coursePopularityChart'), {
            type: 'bar',
            data: {
                labels: ['Web Dev', 'Data Science', 'AI/ML', 'UI/UX', 'Cybersecurity'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        '#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1'
                    ]
                }]
            }
        });

        // User Growth Chart
        new Chart(document.getElementById('userGrowthChart'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Users',
                    data: [1000, 1500, 2000, 2500, 3000, 4000],
                    backgroundColor: '#0dcaf0'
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
                        <h4 className="mb-0"><i className="fa-solid fa-chart-bar me-2" />Reports</h4>
                        {/* Export Toolbar */}
                        <div className="export-toolbar mb-3 d-flex gap-2 align-items-center">
                            <button id="exportBtn" className="btn btn-outline-primary" title="Export CSV">
                                <i className="fa-solid fa-file-csv me-1" /> Export CSV
                            </button>
                            <button id="printBtn" className="btn btn-outline-secondary" title="Print Report">
                                <i className="fa-solid fa-print me-1" /> Print
                            </button>
                        </div>
                    </div>
                    {/* Filters */}
                    <section className="bg-light mb-4 p-3 shadow-sm">
                        <h6 className="mb-3"><i className="fa-solid fa-filter me-2" />Filter Reports</h6>
                        <form className="row g-3 align-items-end">
                            <div className="col-md-3">
                                <label className="form-label">From</label>
                                <input type="date" className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">To</label>
                                <input type="date" className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Course</label>
                                <select className="form-select">
                                    <option selected>All Courses</option>
                                    <option>Web Development</option>
                                    <option>Data Science</option>
                                    <option>Design</option>
                                </select>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <button type="submit" className="btn btn-primary w-100">
                                    <i className="fa-solid fa-magnifying-glass me-1" /> Search
                                </button>
                            </div>
                        </form>
                    </section>
                    {/* Summary Cards */}
                    <section className="row g-3 mb-4">
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Total Revenue</h6>
                                <p className="fs-4 fw-bold">₹2.3L</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Outstanding Payments</h6>
                                <p className="fs-4 fw-bold">₹45K</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="stat-card">
                                <h6>Top Course</h6>
                                <p className="fs-4 fw-bold">Web Development</p>
                            </div>
                        </div>
                    </section>
                    {/* Charts */}
                    <section className="row g-3 mb-4">
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>Revenue Over Time</h6>
                                <canvas id="revenueOverTimeChart" height={150} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>Enrollments Over Time</h6>
                                <canvas id="enrollmentsOverTimeChart" height={150} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>Expenses Over Time</h6>
                                <canvas id="expensesOverTimeChart" height={150} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>Profit Over Time</h6>
                                <canvas id="profitOverTimeChart" height={150} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>Course Popularity</h6>
                                <canvas id="coursePopularityChart" height={150} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="chart-card">
                                <h6>User Growth</h6>
                                <canvas id="userGrowthChart" height={150} />
                            </div>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        )
    }
}

export default Report
import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import axios from "axios";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

// server.js
const express = require("express");
const cors = require("cors");
const db = require("./con"); // your db.js

const app = express();
app.use(cors());

app.get("/api/stats", (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM courses) AS courses,
      (SELECT COUNT(*) FROM students) AS students,
      (SELECT IFNULL(SUM(amount),0) FROM payments) AS payments,
      (SELECT COUNT(*) FROM lectures) AS lectures
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]); // { courses: 12, students: 245, payments: 150000, lectures: 89 }
  });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));


class Dashboard extends React.Component {




  componentDidMount() {
    // Revenue Chart
    const ctxRevenue = document.getElementById('revenueChart')?.getContext('2d');
    if (ctxRevenue) {
      new Chart(ctxRevenue, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Revenue (₹)',
            data: [25000, 32000, 28000, 35000, 42000, 50000],
            borderColor: '#0d6efd',
            backgroundColor: 'rgba(13, 110, 253, 0.2)',
            fill: true,
            tension: 0.3
          }]
        }
      });
    }

    // Lectures Chart
    const ctxLectures = document.getElementById('lecturesChart')?.getContext('2d');
    if (ctxLectures) {
      new Chart(ctxLectures, {
        type: 'bar',
        data: {
          labels: ['Math', 'Science', 'English', 'History', 'Art'],
          datasets: [{
            label: 'Lectures',
            data: [15, 20, 12, 18, 10],
            backgroundColor: '#6610f2'
          }]
        }
      });
    }
  }



  render() {
    return (
      <div className="body">
        <Header />
        <Sidebar />
        <main className="content p-4">
          {/* Stats */}
          <section className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="stat-card">
                <h6>Courses</h6>
                <p className="fs-4 fw-bold">12</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-card">
                <h6>Students</h6>
                <p className="fs-4 fw-bold">245</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-card">
                <h6>Payments</h6>
                <p className="fs-4 fw-bold">₹1.5L</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-card">
                <h6>Lectures</h6>
                <p className="fs-4 fw-bold">89</p>
              </div>
            </div>
          </section>
          {/* Charts */}
          <section className="row g-3">
            <div className="col-lg-6">
              <div className="chart-card">
                <h6>Monthly Revenue</h6>
                <canvas id="revenueChart" height={150} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="chart-card">
                <h6>Lectures per Subject</h6>
                <canvas id="lecturesChart" height={150} />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    )
  }
}

export default Dashboard
import React from "react"
import { Link } from "react-router-dom"
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
class Sidebar extends React.Component {
    componentDidMount() {
        const currentPath = window.location.pathname;
        document.querySelectorAll(".sidebar .nav-link").forEach(link => {
            if (link.getAttribute("href") === currentPath) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }
    render() {
        return (
            <aside className="sidebar">
                <ul className="nav flex-column pt-3">
                    <li className="nav-item"><Link className="nav-link" to="/"><i className="fa-solid fa-gauge me-2" /><span>Dashboard</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/course"><i className="fa-solid fa-book me-2" /><span>Courses</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/batch"><i className="fa-solid fa-people-group me-2" /><span>Batches</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/subject"><i className="fa-solid fa-book-open me-2" /><span>Subjects</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/professor"><i className="fa-solid fa-user-tie me-2" /><span>Professors</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/lecture"><i className="fa-solid fa-chalkboard-teacher me-2" /><span>Lectures</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/report"><i className="fa-solid fa-chart-bar me-2" /><span>Reports</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/payment"><i className="fa-solid fa-credit-card me-2" /><span>Payments</span></Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/login"><i className="fa-solid fa-right-from-bracket me-2" /><span>Logout</span></Link></li>
                </ul>
            </aside>
        )
    }
}
export default Sidebar
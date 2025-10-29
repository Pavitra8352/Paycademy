import React from "react";
import { Link } from "react-router-dom";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
class Header extends React.Component {
  componentDidMount() {
    // Sidebar toggle
    const toggleBtn = document.getElementById("sidebarToggle");
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".content");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
        mainContent.classList.toggle("expanded");
      });
    }
  }
  render() {
    return (
      <header className="navbar navbar-dark bg-primary fixed-top shadow">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <button id="sidebarToggle" className="btn btn-outline-light me-2">
              <i className="fa-solid fa-bars" />
            </button>
            <Link className="navbar-brand d-flex align-items-center" to="/">
              <img src="admin/assets/img/logo-black.ico" alt="Paycademy Logo" width={30} className="me-2" />
              <span>Paycademy</span>
            </Link>
          </div>
          <nav>
            <Link to="/profile" className="d-flex align-items-center text-white text-decoration-none">
              <i className="fa-solid fa-user-circle me-2 fs-5" />
              Pavitra
            </Link>
          </nav>
        </div>
      </header>
    )
  }
}
export default Header
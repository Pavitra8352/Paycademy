import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

class AddProfessor extends React.Component {
  render() {
    return (
      <div className="body">
        <Header />
        <Sidebar />
        <main className="content p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0"><i className="fa-solid fa-plus me-2" />Add Professor</h4>
            <Link to="/Professor" className="btn btn-secondary">
              <i className="fa-solid fa-arrow-left me-2" /> Back to Professors
            </Link>
          </div>
          <div className="card shadow-sm">
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="professorName" className="form-label">Full Name</label>
                  <input type="text" className="form-control" id="professorName" placeholder="Enter professor's full name" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="professorSubject" className="form-label">Subject</label>
                  <input type="text" className="form-control" id="professorSubject" placeholder="Enter subject" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="professorEmail" className="form-label">Email</label>
                  <input type="email" className="form-control" id="professorEmail" placeholder="Enter email address" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="professorPhone" className="form-label">Phone</label>
                  <input type="tel" className="form-control" id="professorPhone" placeholder="Enter phone number" required />
                </div>
                <div className="d-flex justify-content-end">
                  <button type="reset" className="btn btn-outline-secondary me-2">Reset</button>
                  <button type="submit" className="btn btn-primary"><i className="fa-solid fa-save me-2" />Save</button>
                </div>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }
}

export default AddProfessor
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Login';
import ForgotPassword from './Forgot-password';
import Dashboard from './Dashboard';
import Batch from './Batch';
import Course from './Course';
import Lecture from './Lecture';
import Payment from './Payment';
import Professor from './Professor';
import Profile from './Profile';
import Report from './Report';
import Subject from './Subject';
import AddBatch from './AddBatch';
import AddCourse from './AddCourse';
import AddLecture from './AddLecture';
import AddPayment from './AddPayment';
import AddProfessor from './AddProfessor';
import AddSubject from './AddSubject';
import EditBatch from './EditBatch';
import EditCourse from './EditCourse';
import EditProfessor from './EditProfessor';
import EditSubject from './EditSubject';

const root = ReactDOM.createRoot(document.getElementById('root'));
function MyRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/batch" element={<Batch />} />
                <Route path="/course" element={<Course />} />
                <Route path="/lecture" element={<Lecture />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/professor" element={<Professor />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/report" element={<Report />} />
                <Route path="/subject" element={<Subject />} />
                <Route path="/AddBatch" element={<AddBatch />} />
                <Route path="/AddCourse" element={<AddCourse />} />
                <Route path="/AddLecture" element={<AddLecture />} />
                <Route path="/AddPayment" element={<AddPayment />} />
                <Route path="/AddProfessor" element={<AddProfessor />} />
                <Route path="/AddSubject" element={<AddSubject />} />
                <Route path="/EditBatch" element={<EditBatch />} />
                <Route path="/EditCourse" element={<EditCourse />} />
                <Route path="/EditProfessor" element={<EditProfessor />} />
                <Route path="/EditSubject" element={<EditSubject />} />
            </Routes>
        </BrowserRouter>
    )
}
root.render(<MyRouter />);
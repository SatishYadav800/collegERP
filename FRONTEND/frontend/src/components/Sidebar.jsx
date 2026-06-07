// components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-primary text-white vh-100 p-3" style={{ width: "250px" }}>
      <h5 className="mb-4">School Time</h5>

      <ul className="nav flex-column">
        <li><Link to="/admin" className="text-white">Dashboard</Link></li>
        <li>Front Office</li>
        <li>Student Information</li>
        <li>Academics</li>
        <li>Examinations</li>
        <li>Human Resource</li>
        <li>Inventory</li>
        <li>Reports</li>
      </ul>
    </div>
  );
};

export default Sidebar;
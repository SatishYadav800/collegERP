import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from "./components/Home";
import Login from "./components/Login";
import StudentLogin from "./components/StudentLogin";
import FacultyLogin from "./components/FacultyLogin";
import AdminLogin from "./components/AdminLogin";
import Register from "./components/Register";
import PrivateRoute from "./components/PrivateRoute";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import AdminDashboard from "./pages/AdminDashboard"; // fixed name
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import Ai from "./components/Ai";


function App() {
  return (
    <Router>
      <AuthProvider>
       
        <Routes>
          {/* Public Routes */}
          <Route path="/ai" element={<Ai />} />
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/faculty-login" element={<FacultyLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/student-dashboard"
            element={
              <PrivateRoute roles={["Student"]}>
                <StudentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/faculty-dashboard"
            element={
              <PrivateRoute roles={["Faculty"]}>
                <FacultyDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <PrivateRoute roles={["Admin"]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          {/* 404 Page */}
          <Route
            path="/unauthorized"
            element={
              <div style={{ padding: "20px" }}>
                <h1>403 - Unauthorized</h1>
                <p>You don’t have permission to view this page.</p>
              </div>
            }
          />

          <Route
            path="*"
            element={
              <div style={{ padding: "20px" }}>
                <h1>404 - Page Not Found</h1>
              </div>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;

import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";

export default function FacultyDashboard() {
  const [faculty, setFaculty] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [studentAttendance, setStudentAttendance] = useState({});
  const [loadingStudents, setLoadingStudents] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        if (!user?.userId) {
          setError("User not authenticated");
          setLoading(false);
          return;
        }

        // Try fetching by email first (from localStorage)
        const email = localStorage.getItem("email");
        if (email) {
          try {
            const facultyRes = await api.get("/faculty", { params: { email } });
            setFaculty(facultyRes.data);
          } catch (err) {
            console.error("Could not fetch faculty by email:", err);
            // Fallback: try by userId
            try {
              const facultyRes = await api.get(`/faculty/${user.userId}`);
              setFaculty(facultyRes.data);
            } catch (fallbackErr) {
              console.error("Could not fetch faculty by ID:", fallbackErr);
            }
          }
        }

        // Fetch all courses
        const courseRes = await api.get("/courses");
        setCourses(Array.isArray(courseRes.data) ? courseRes.data : []);
        setError("");
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchFacultyData();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleMarkAttendance = (course) => {
    setSelectedCourse(course);
    setShowAttendanceModal(true);
    setStudentAttendance({});
    fetchStudentsForCourse(course._id);
  };

  const fetchStudentsForCourse = async (courseId) => {
    setLoadingStudents(true);
    try {
      const res = await api.get(`/attendance/course/${courseId}/students`);
      const studentsList = Array.isArray(res.data) ? res.data : [];
      setStudents(studentsList);
      // Initialize attendance for all students
      const initialAttendance = {};
      studentsList.forEach((student) => {
        initialAttendance[student._id] = "Present";
      });
      setStudentAttendance(initialAttendance);
    } catch (err) {
      console.error("Failed to fetch students:", err);
      setError("Failed to load students for this course");
    } finally {
      setLoadingStudents(false);
    }
  };

  const handleAttendanceStatusChange = (studentId, status) => {
    setStudentAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const submitAttendance = async () => {
    if (!selectedCourse || !attendanceDate) {
      setError("Please select a course and date");
      return;
    }

    if (students.length === 0) {
      setError("No students in this course");
      return;
    }

    try {
      // Create attendance records for each student
      const attendanceRecords = students.map((student) => ({
        studentId: student._id,
        courseId: selectedCourse._id,
        date: new Date(attendanceDate),
        status: studentAttendance[student._id] || "Present",
      }));

      // Submit each attendance record
      for (const record of attendanceRecords) {
        await api.post("/attendance", record);
      }

      setSuccessMessage(
        `Attendance marked successfully for ${students.length} students on ${attendanceDate}`,
      );
      setTimeout(() => setSuccessMessage(""), 3000);
      setShowAttendanceModal(false);
      setSelectedCourse(null);
      setStudents([]);
      setStudentAttendance({});
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit attendance");
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingBox}>Loading faculty dashboard...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>Faculty Dashboard</h1>
          <p>Welcome, {faculty?.name || "Faculty Member"}</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <div style={styles.mainContent}>
        {error && <div style={styles.errorBox}>{error}</div>}
        {successMessage && (
          <div style={styles.successBox}>{successMessage}</div>
        )}

        {/* Faculty Info Section */}
        {faculty && (
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Your Profile</h2>
            <div style={styles.profileInfo}>
              <p>
                <strong>Name:</strong> {faculty.name}
              </p>
              <p>
                <strong>Email:</strong> {faculty.email}
              </p>
              <p>
                <strong>Department:</strong> {faculty.department || "N/A"}
              </p>
              <p>
                <strong>Qualification:</strong> {faculty.qualification || "N/A"}
              </p>
            </div>
          </div>
        )}

        {/* Assigned Courses Section */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Assigned Courses</h2>
          {courses && courses.length > 0 ? (
            <div style={styles.courseGrid}>
              {courses.map((course) => (
                <div key={course._id} style={styles.courseCard}>
                  <h3>{course.name || course.courseName}</h3>
                  <p>
                    <strong>Code:</strong>{" "}
                    {course.code || course.courseCode || "N/A"}
                  </p>
                  <p>
                    <strong>Credits:</strong> {course.credits || "N/A"}
                  </p>
                  <div style={styles.actionButtons}>
                    <button
                      style={{ ...styles.actionBtn, ...styles.primaryBtn }}
                      onClick={() => handleMarkAttendance(course)}
                    >
                      Mark Attendance
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={styles.noData}>No courses assigned yet</p>
          )}
        </div>
      </div>

      {/* Attendance Modal */}
      {showAttendanceModal && (
        <div
          style={styles.modalOverlay}
          onClick={() => setShowAttendanceModal(false)}
        >
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2>
                Mark Attendance -{" "}
                {selectedCourse?.name || selectedCourse?.courseName}
              </h2>
              <button
                onClick={() => setShowAttendanceModal(false)}
                style={styles.closeButton}
              >
                ✕
              </button>
            </div>

            <div style={styles.modalContent}>
              <div style={styles.formGroup}>
                <label>Date:</label>
                <input
                  type="date"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                  style={styles.dateInput}
                />
              </div>

              {loadingStudents ? (
                <div style={{ textAlign: "center", padding: "20px" }}>
                  Loading students...
                </div>
              ) : students.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#999",
                  }}
                >
                  No students enrolled in this course
                </div>
              ) : (
                <div style={styles.studentsList}>
                  <table style={styles.attendanceTable}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Roll Number</th>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student._id} style={styles.tableRow}>
                          <td style={styles.td}>
                            {student.rollNumber || "N/A"}
                          </td>
                          <td style={styles.td}>{student.name}</td>
                          <td style={styles.td}>
                            <select
                              value={
                                studentAttendance[student._id] || "Present"
                              }
                              onChange={(e) =>
                                handleAttendanceStatusChange(
                                  student._id,
                                  e.target.value,
                                )
                              }
                              style={styles.attendanceSelect}
                            >
                              <option value="Present">Present</option>
                              <option value="Absent">Absent</option>
                              <option value="Leave">Leave</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div style={styles.modalFooter}>
              <button
                onClick={() => setShowAttendanceModal(false)}
                style={styles.cancelButton}
              >
                Cancel
              </button>
              <button
                onClick={submitAttendance}
                style={styles.submitButton}
                disabled={students.length === 0}
              >
                Submit Attendance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    color: "#fff",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
  },

  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },

  statCard: {
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    textAlign: "center",
    color: "#fff",
    transition: "0.3s",
    cursor: "pointer",
  },

  statCardHover: {
    transform: "translateY(-10px) scale(1.05)",
  },

  statLabel: {
    fontSize: "14px",
    opacity: 0.8,
  },

  statValue: {
    fontSize: "30px",
    fontWeight: "700",
    marginTop: "10px",
  },

  tabsContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
    padding: "12px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    overflowX: "auto",
  },

  tabButton: {
    padding: "10px 18px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    transition: "0.3s",
  },

  tabActive: {
    background: "#fff",
    color: "#333",
  },

  mainContent: {
    maxWidth: "1200px",
    margin: "auto",
  },

  card: {
    borderRadius: "18px",
    padding: "25px",
    marginBottom: "25px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    color: "#fff",
    boxShadow: "0 15px 50px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },

  cardTitle: {
    fontSize: "20px",
    marginBottom: "20px",
    fontWeight: "600",
  },

  profileGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },

  profileItem: {
    padding: "15px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.2)",
    transition: "0.3s",
  },

  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },

  attendanceItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
  },

  marksItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
  },

  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },

  courseCard: {
    padding: "16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.2)",
    transition: "0.3s",
  },

  examGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },

  examCard: {
    padding: "16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.2)",
  },

  booksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },

  bookCard: {
    padding: "16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.2)",
  },

  table: {
    overflowX: "auto",
  },

  th: {
    padding: "12px",
    fontWeight: "600",
  },

  td: {
    padding: "12px",
  },

  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    color: "#fff",
  },

  gradeBadge: {
    padding: "5px 10px",
    borderRadius: "6px",
    background: "#fff",
    color: "#333",
  },

  noData: {
    textAlign: "center",
    opacity: 0.7,
  },

  logoutButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};
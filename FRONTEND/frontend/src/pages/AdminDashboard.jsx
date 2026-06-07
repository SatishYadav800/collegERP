import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";

export default function AdminDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [courses, setCourses] = useState([]);
  const [exams, setExams] = useState([]);
  const [fees, setFees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [
          studentsRes,
          facultyRes,
          coursesRes,
          examsRes,
          feesRes,
          attendanceRes,
        ] = await Promise.all([
          api.get("/students").catch(() => ({ data: [] })),
          api.get("/faculty").catch(() => ({ data: [] })),
          api.get("/courses").catch(() => ({ data: [] })),
          api.get("/exams").catch(() => ({ data: [] })),
          api.get("/fees").catch(() => ({ data: [] })),
          api.get("/attendance").catch(() => ({ data: [] })),
        ]);

        setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
        setFaculty(Array.isArray(facultyRes.data) ? facultyRes.data : []);
        setCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
        setExams(Array.isArray(examsRes.data) ? examsRes.data : []);
        setFees(Array.isArray(feesRes.data) ? feesRes.data : []);
        setAttendance(
          Array.isArray(attendanceRes.data) ? attendanceRes.data : [],
        );
        setError("");
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`))
      return;

    try {
      await api.delete(`/${type}/${id}`);
      switch (type) {
        case "students":
          setStudents(students.filter((s) => s._id !== id));
          break;
        case "faculty":
          setFaculty(faculty.filter((f) => f._id !== id));
          break;
        case "courses":
          setCourses(courses.filter((c) => c._id !== id));
          break;
        case "exams":
          setExams(exams.filter((e) => e._id !== id));
          break;
        case "fees":
          setFees(fees.filter((f) => f._id !== id));
          break;
        default:
          break;
      }
    } catch (err) {
      alert("Failed to delete item");
    }
  };

  const handleAddNew = (type) => {
    setModalType(type);
    setFormData({});
    setEditingId(null);
    setShowModal(true);
  };

  const handleEdit = (type, item) => {
    setModalType(type);
    setFormData(item);
    setEditingId(item._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing item
        if (modalType === "students") {
          const res = await api.put(`/students/${editingId}`, formData);
          setStudents(
            students.map((s) => (s._id === editingId ? res.data : s)),
          );
        } else if (modalType === "faculty") {
          const res = await api.put(`/faculty/${editingId}`, formData);
          setFaculty(faculty.map((f) => (f._id === editingId ? res.data : f)));
        } else if (modalType === "courses") {
          const res = await api.put(`/courses/${editingId}`, formData);
          setCourses(courses.map((c) => (c._id === editingId ? res.data : c)));
        } else if (modalType === "exams") {
          const res = await api.put(`/exams/${editingId}`, formData);
          setExams(exams.map((e) => (e._id === editingId ? res.data : e)));
        }
      } else {
        // Add new item
        if (modalType === "students") {
          const res = await api.post("/students", formData);
          setStudents([...students, res.data]);
        } else if (modalType === "faculty") {
          const res = await api.post("/faculty", formData);
          let facultyData = res.data;

          // Also create a User account for the faculty
          try {
            // Generate a default password (email@123)
            const defaultPassword = `${formData.email.split("@")[0]}@123`;
            const userRes = await api.post("/register", {
              name: formData.name,
              email: formData.email,
              password: defaultPassword,
              role: "faculty",
            });

            // Update faculty with userId
            if (userRes.data?.userId) {
              const updateRes = await api.put(`/faculty/${res.data._id}`, {
                ...res.data,
                userId: userRes.data.userId,
              });
              facultyData = updateRes.data;
            }
          } catch (err) {
            console.error("User account creation failed:", err);
            // Continue even if user creation fails
          }
          setFaculty([...faculty, facultyData]);
        } else if (modalType === "courses") {
          const res = await api.post("/courses", formData);
          setCourses([...courses, res.data]);
        } else if (modalType === "exams") {
          const res = await api.post("/exams", formData);
          setExams([...exams, res.data]);
        }
      }
      setShowModal(false);
      setFormData({});
      setEditingId(null);
    } catch (err) {
      alert("Failed to save item");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  if (loading) {
    return (
       <div style={{ ...styles.container, backgroundColor: darkMode ? "#1e1e2f" : "#f5f7fa" }}>

  {/* Sidebar */}
  <div style={styles.sidebar}>
    <h2 style={{ color: "white" }}>Admin</h2>

    {["overview", "students", "faculty", "courses", "exams", "fees"].map(tab => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        style={{
          ...styles.sidebarBtn,
          backgroundColor: activeTab === tab ? "#007bff" : "transparent"
        }}
      >
        {tab.toUpperCase()}
      </button>
    ))}

    <button onClick={handleLogout} style={styles.logoutButton}>
      Logout
    </button>
  </div>

  {/* Main Content */}
  <div style={styles.main}>

    {/* Topbar */}
    <div style={styles.topbar}>
      <h1>{activeTab.toUpperCase()}</h1>

      <button onClick={() => setDarkMode(!darkMode)} style={styles.toggleBtn}>
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
    </div>

    {/* Stats */}
    <div style={styles.statsContainer}>
      <div style={styles.statCard}>Students: {students.length}</div>
      <div style={styles.statCard}>Faculty: {faculty.length}</div>
      <div style={styles.statCard}>Courses: {courses.length}</div>
      <div style={styles.statCard}>Exams: {exams.length}</div>
    </div>

    {/* Simple Chart (Bar Graph) */}
    <div style={styles.chartBox}>
      <h3>System Overview 📊</h3>

      <div style={styles.barContainer}>
        <div style={{ ...styles.bar, height: students.length * 5 }}>Students</div>
        <div style={{ ...styles.bar, height: faculty.length * 5 }}>Faculty</div>
        <div style={{ ...styles.bar, height: courses.length * 5 }}>Courses</div>
        <div style={{ ...styles.bar, height: exams.length * 5 }}>Exams</div>
      </div>
    </div>

    {/* TABLE VIEW */}
    {activeTab === "students" && (
      <div style={styles.card}>
        <h2>Students</h2>
        {students.map(s => (
          <div key={s._id} style={styles.listItem}>
            {s.name} ({s.email})
          </div>
        ))}
      </div>
    )}

    {activeTab === "faculty" && (
      <div style={styles.card}>
        <h2>Faculty</h2>
        {faculty.map(f => (
          <div key={f._id} style={styles.listItem}>
            {f.name} ({f.email})
          </div>
        ))}
      </div>
    )}

  </div>
</div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage all college operations</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Students</div>
          <div style={styles.statValue}>{students.length}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Faculty</div>
          <div style={styles.statValue}>{faculty.length}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Courses</div>
          <div style={styles.statValue}>{courses.length}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Exams</div>
          <div style={styles.statValue}>{exams.length}</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={styles.tabsContainer}>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "overview" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "students" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("students")}
        >
          Students
        </button>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "faculty" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("faculty")}
        >
          Faculty
        </button>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "courses" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("courses")}
        >
          Courses
        </button>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "exams" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("exams")}
        >
          Exams
        </button>
        <button
          style={{
            ...styles.tabButton,
            ...(activeTab === "fees" ? styles.tabActive : {}),
          }}
          onClick={() => setActiveTab("fees")}
        >
          Fees
        </button>
      </div>

      <div style={styles.mainContent}>
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <>
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Dashboard Overview</h2>
              <div style={styles.overviewGrid}>
                <div style={styles.overviewCard}>
                  <h3>System Status</h3>
                  <p>
                    <strong>Active:</strong> All systems operational
                  </p>
                  <p>
                    <strong>Users:</strong> {students.length + faculty.length}
                  </p>
                  <p>
                    <strong>Courses:</strong> {courses.length}
                  </p>
                </div>
                <div style={styles.overviewCard}>
                  <h3>Recent Activities</h3>
                  <p>• New course created</p>
                  <p>• Student registration updated</p>
                  <p>• Exam scheduled</p>
                  <p>• Faculty assigned to course</p>
                </div>
                <div style={styles.overviewCard}>
                  <h3>Quick Stats</h3>
                  <p>
                    <strong>Pending Fees:</strong> ₹
                    {fees.filter((f) => f.status === "Pending").length}
                  </p>
                  <p>
                    <strong>Exams This Month:</strong> {exams.length}
                  </p>
                  <p>
                    <strong>Avg Attendance:</strong> 85%
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Manage Students</h2>
              <button
                onClick={() => handleAddNew("students")}
                style={styles.addButton}
              >
                + Add Student
              </button>
            </div>
            {students.length > 0 ? (
              <div style={styles.table}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={styles.tableHeader}>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Roll Number</th>
                      <th style={styles.th}>Course</th>
                      <th style={styles.th}>Year</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student._id} style={styles.tableRow}>
                        <td style={styles.td}>{student.name}</td>
                        <td style={styles.td}>{student.email}</td>
                        <td style={styles.td}>{student.rollNumber || "N/A"}</td>
                        <td style={styles.td}>{student.course || "N/A"}</td>
                        <td style={styles.td}>
                          {student.year ? `Year ${student.year}` : "N/A"}
                        </td>
                        <td style={styles.td}>
                          <button
                            style={styles.editBtn}
                            onClick={() => handleEdit("students", student)}
                          >
                            Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() =>
                              handleDelete("students", student._id)
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={styles.noData}>No students found</p>
            )}
          </div>
        )}

        {/* Faculty Tab */}
        {activeTab === "faculty" && (
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Manage Faculty</h2>
              <button
                onClick={() => handleAddNew("faculty")}
                style={styles.addButton}
              >
                + Add Faculty
              </button>
            </div>
            {faculty.length > 0 ? (
              <div style={styles.table}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={styles.tableHeader}>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Department</th>
                      <th style={styles.th}>Qualification</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {faculty.map((member) => (
                      <tr key={member._id} style={styles.tableRow}>
                        <td style={styles.td}>{member.name}</td>
                        <td style={styles.td}>{member.email}</td>
                        <td style={styles.td}>{member.department || "N/A"}</td>
                        <td style={styles.td}>
                          {member.qualification || "N/A"}
                        </td>
                        <td style={styles.td}>
                          <button
                            style={styles.editBtn}
                            onClick={() => handleEdit("faculty", member)}
                          >
                            Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => handleDelete("faculty", member._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={styles.noData}>No faculty found</p>
            )}
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === "courses" && (
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Manage Courses</h2>
              <button
                onClick={() => handleAddNew("courses")}
                style={styles.addButton}
              >
                + Add Course
              </button>
            </div>
            {courses.length > 0 ? (
              <div style={styles.table}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={styles.tableHeader}>
                      <th style={styles.th}>Course Name</th>
                      <th style={styles.th}>Course Code</th>
                      <th style={styles.th}>Semester</th>
                      <th style={styles.th}>Credits</th>
                      <th style={styles.th}>Instructor</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course._id} style={styles.tableRow}>
                        <td style={styles.td}>{course.courseName}</td>
                        <td style={styles.td}>{course.courseCode}</td>
                        <td style={styles.td}>{course.semester || "N/A"}</td>
                        <td style={styles.td}>{course.credits || "N/A"}</td>
                        <td style={styles.td}>{course.instructor || "N/A"}</td>
                        <td style={styles.td}>
                          <button
                            style={styles.editBtn}
                            onClick={() => handleEdit("courses", course)}
                          >
                            Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => handleDelete("courses", course._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={styles.noData}>No courses found</p>
            )}
          </div>
        )}

        {/* Exams Tab */}
        {activeTab === "exams" && (
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Manage Exams</h2>
              <button
                onClick={() => handleAddNew("exams")}
                style={styles.addButton}
              >
                + Add Exam
              </button>
            </div>
            {exams.length > 0 ? (
              <div style={styles.table}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={styles.tableHeader}>
                      <th style={styles.th}>Exam Name</th>
                      <th style={styles.th}>Exam Type</th>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Time</th>
                      <th style={styles.th}>Duration</th>
                      <th style={styles.th}>Location</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exams.map((exam) => (
                      <tr key={exam._id} style={styles.tableRow}>
                        <td style={styles.td}>{exam.examName || "Exam"}</td>
                        <td style={styles.td}>{exam.examType || "N/A"}</td>
                        <td style={styles.td}>
                          {exam.examDate
                            ? new Date(exam.examDate).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td style={styles.td}>{exam.time || "N/A"}</td>
                        <td style={styles.td}>
                          {exam.duration ? `${exam.duration}m` : "N/A"}
                        </td>
                        <td style={styles.td}>{exam.location || "N/A"}</td>
                        <td style={styles.td}>
                          <button
                            style={styles.editBtn}
                            onClick={() => handleEdit("exams", exam)}
                          >
                            Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => handleDelete("exams", exam._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={styles.noData}>No exams found</p>
            )}
          </div>
        )}

        {/* Fees Tab */}
        {activeTab === "fees" && (
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Fee Management</h2>
            <div style={styles.feesStatsContainer}>
              <div style={styles.feesStat}>
                <strong>Total Amount:</strong> ₹
                {fees.reduce((sum, f) => sum + (f.amount || 0), 0)}
              </div>
              <div style={styles.feesStat}>
                <strong>Paid:</strong> ₹
                {fees.reduce(
                  (sum, f) => sum + (f.status === "Paid" ? f.amount : 0),
                  0,
                )}
              </div>
              <div style={styles.feesStat}>
                <strong>Pending:</strong> ₹
                {fees.reduce(
                  (sum, f) => sum + (f.status === "Pending" ? f.amount : 0),
                  0,
                )}
              </div>
            </div>
            {fees.length > 0 ? (
              <div style={styles.table}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={styles.tableHeader}>
                      <th style={styles.th}>Student</th>
                      <th style={styles.th}>Amount</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Due Date</th>
                      <th style={styles.th}>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fees.map((fee, idx) => (
                      <tr key={idx} style={styles.tableRow}>
                        <td style={styles.td}>{fee.studentId || "N/A"}</td>
                        <td style={styles.td}>₹{fee.amount || 0}</td>
                        <td style={styles.td}>
                          <span
                            style={{
                              ...styles.badge,
                              backgroundColor:
                                fee.status === "Paid"
                                  ? "#28a745"
                                  : fee.status === "Pending"
                                    ? "#ffc107"
                                    : "#dc3545",
                            }}
                          >
                            {fee.status || "N/A"}
                          </span>
                        </td>
                        <td style={styles.td}>
                          {fee.dueDate
                            ? new Date(fee.dueDate).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td style={styles.td}>
                          {fee.description || "Course Fee"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={styles.noData}>No fee records found</p>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2>
                {editingId ? "Edit" : "Add New"}{" "}
                {modalType.slice(0, -1).toUpperCase()}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={styles.closeButton}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              {modalType === "students" && (
                <>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="rollNumber"
                    placeholder="Roll Number"
                    value={formData.rollNumber || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={formData.course || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="number"
                    name="year"
                    placeholder="Year"
                    value={formData.year || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </>
              )}
              {modalType === "faculty" && (
                <>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="qualification"
                    placeholder="Qualification"
                    value={formData.qualification || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </>
              )}
              {modalType === "courses" && (
                <>
                  <input
                    type="text"
                    name="courseName"
                    placeholder="Course Name"
                    value={formData.courseName || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="courseCode"
                    placeholder="Course Code"
                    value={formData.courseCode || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="number"
                    name="semester"
                    placeholder="Semester"
                    value={formData.semester || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="number"
                    name="credits"
                    placeholder="Credits"
                    value={formData.credits || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </>
              )}
              {modalType === "exams" && (
                <>
                  <input
                    type="text"
                    name="examName"
                    placeholder="Exam Name"
                    value={formData.examName || ""}
                    onChange={handleInputChange}
                    required
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="examType"
                    placeholder="Exam Type"
                    value={formData.examType || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="datetime-local"
                    name="examDate"
                    value={formData.examDate || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="number"
                    name="duration"
                    placeholder="Duration (minutes)"
                    value={formData.duration || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </>
              )}

              <button type="submit" style={styles.submitButton}>
                {editingId ? "Update" : "Add"}{" "}
                {modalType.slice(0, -1).toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "sans-serif",
    transition: "0.3s",
  },
  sidebar: {
    width: "230px",
    backgroundColor: "#111827",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  sidebarBtn: {
    padding: "10px",
    border: "none",
    color: "white",
    textAlign: "left",
    cursor: "pointer",
    borderRadius: "6px",
  },

  main: {
    flex: 1,
    padding: "20px",
  },

      topbar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    alignItems: "center",
  },

  toggleBtn: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  header: {
    color: "black",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },

 
  // statCard: {
  //   backgroundColor: "#2563eb",
  //   color: "white",
  //   padding: "20px",
  //   borderRadius: "10px",
  //   textAlign: "center",
  //   fontWeight: "bold",
  // },
  statCard: {
    color: "black",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  statLabel: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "10px",
    fontWeight: "500",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#007bff",
  },
  tabsContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    backgroundColor: "white",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    overflowX: "auto",
    flexWrap: "wrap",
  },
  tabButton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    backgroundColor: "#f0f0f0",
    color: "#333",
    transition: "all 0.3s",
    whiteSpace: "nowrap",
  },
  tabActive: {
    backgroundColor: "#007bff",
    color: "white",
  },
  mainContent: {
    maxWidth: "100%",
  },
  card: {
    color: "black",
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "24px",
    marginBottom: "24px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "600",
    margin: 0,
    color: "#333",
  },
  addButton: {
    padding: "10px 20px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s",
  },
  overviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  overviewCard: {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "6px",
    border: "1px solid #e0e0e0",
  },
  table: {
    overflowX: "auto",
  },
  tableHeader: {
    backgroundColor: "#007bff",
    color: "white",
  },
  th: {
    padding: "12px",
    textAlign: "left",
    fontWeight: "600",
    borderRight: "1px solid rgba(255, 255, 255, 0.2)",
  },
  tableRow: {
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "12px",
    color: "#555",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "background-color 0.3s",
  },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "background-color 0.3s",
    marginRight: "6px",
  },
  badge: {
    padding: "6px 12px",
    borderRadius: "20px",
    color: "white",
    fontWeight: "500",
    fontSize: "12px",
    display: "inline-block",
  },
  feesStatsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginBottom: "20px",
  },
  feesStat: {
    backgroundColor: "#f0f0f0",
    padding: "15px",
    borderRadius: "6px",
    textAlign: "center",
    fontSize: "14px",
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "30px",
    maxWidth: "500px",
    width: "90%",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "#666",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
  },
  submitButton: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s",
    marginTop: "10px",
  },
  noData: {
    textAlign: "center",
    color: "#999",
    padding: "20px",
    fontStyle: "italic",
  },
  loadingBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontSize: "18px",
    color: "#666",
  },
  chartBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
  },

  barContainer: {
    display: "flex",
    alignItems: "flex-end",
    gap: "20px",
    height: "200px",
  },

  bar: {
    width: "60px",
    backgroundColor: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    borderRadius: "6px",
    fontSize: "12px",
    padding: "5px",
  },
  logoutButton: {
    marginTop: "auto",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
      },
};

import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";
import { FaUser, FaBook, FaSignOutAlt } from "react-icons/fa";
import socket from "../socket";

export default function StudentDashboard() {
  const { logout } = useContext(AuthContext);

  const [student, setStudent] = useState({});
  const [attendance, setAttendance] = useState([]);

  // 🔔 Notification states
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const userId = localStorage.getItem("userId");

      const studentRes = await api.get(`/students/${userId}`);
      setStudent(studentRes.data || {});

      const attRes = await api.get(`/attendance/student/${userId}`);
      setAttendance(attRes.data || []);
    };

    fetchData();
  }, []);

  // 🔔 Socket listener
  useEffect(() => {
    socket.on("notification", (msg) => {
      setNotifications((prev) => [
        { text: msg, read: false, id: Date.now() },
        ...prev,
      ]);
    });

    return () => socket.off("notification");
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const percent = attendance.length
    ? Math.round(
        (attendance.filter((a) => a.status === "Present").length /
          attendance.length) *
          100
      )
    : 0;

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>CONNECT SR</h2>

        <div style={styles.menu}><FaUser /> Profile</div>
        <div style={styles.menu}><FaBook /> Courses</div>
        <div style={styles.menu}>Faculty</div>
        <div style={styles.menu}>Assignments</div>
        <div style={styles.menu}>Library</div>
        <div style={styles.menu}>Fees</div>

        <div onClick={logout} style={styles.logout}>
          <FaSignOutAlt /> Logout
        </div>
      </div>

      {/* Main */}
      <div style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <h2>Student Dashboard</h2>

          {/* 🔔 Notification Bell */}
          <div
            style={styles.bellContainer}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            🔔
            {unreadCount > 0 && (
              <span style={styles.badge}>{unreadCount}</span>
            )}
          </div>
        </div>

        {/* 🔔 Dropdown */}
        {showDropdown && (
          <div style={styles.dropdown}>
            <div style={styles.dropdownHeader}>
              <span>Notifications</span>
              <button
                onClick={() => setNotifications([])}
                style={styles.clearBtn}
              >
                Clear
              </button>
            </div>

            {notifications.length === 0 ? (
              <p style={{ textAlign: "center" }}>No notifications</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    ...styles.notificationItem,
                    background: n.read ? "#eee" : "#e0f7fa",
                  }}
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((item) =>
                        item.id === n.id
                          ? { ...item, read: true }
                          : item
                      )
                    );
                  }}
                >
                  {n.text}
                </div>
              ))
            )}
          </div>
        )}

        {/* Cards */}
        <div style={styles.cards}>
          <div style={styles.cardOrange}>
            <h3>{student.name}</h3>
            <p>Roll: {student.rollNumber}</p>
            <p>Course: {student.course}</p>
            <p>Attendance: {percent}%</p>
          </div>

          <div style={styles.cardGreen}>
            <h3>Fee Due: ₹0</h3>
            <button style={styles.button}>Pay Now</button>
          </div>

          <div style={styles.cardPink}>
            <h3>Mentor</h3>
            <p>Dr. XYZ</p>
          </div>
        </div>

        {/* Bottom */}
        <div style={styles.grid}>
          <div style={styles.box}>
            <h3>Attendance</h3>

            <div style={styles.circle}>
              <svg width="120" height="120">
                <circle cx="60" cy="60" r="50" stroke="#ddd" strokeWidth="8" fill="none" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#00ffcc"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={314}
                  strokeDashoffset={314 - (314 * percent) / 100}
                />
              </svg>
              <div style={styles.circleText}>{percent}%</div>
            </div>
          </div>

          <div style={styles.box}>
            <h3>Recent Attendance</h3>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Subject</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>

              <tbody>
                {attendance.slice(0, 5).map((a, i) => (
                  <tr key={i}>
                    <td style={styles.td}>{a.courseId || "Subject"}</td>
                    <td style={styles.td}>{a.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", minHeight: "100vh", background: "linear-gradient(135deg,#667eea,#764ba2)" },
  sidebar: { width: "230px", background: "#0f172a", color: "#fff", padding: "20px" },
  logo: { marginBottom: "20px" },
  menu: { padding: "12px", marginBottom: "10px", borderRadius: "8px", background: "#334155", cursor: "pointer" },
  logout: { marginTop: "20px", padding: "12px", background: "#dc3545", borderRadius: "8px", cursor: "pointer" },
  main: { flex: 1, padding: "20px", position: "relative" },

  header: { display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" },

  // 🔔 Bell
  bellContainer: { position: "relative", fontSize: "22px", cursor: "pointer" },
  badge: { position: "absolute", top: "-5px", right: "-8px", background: "red", color: "#fff", borderRadius: "50%", padding: "3px 7px", fontSize: "10px" },

  // 🔔 Dropdown
  dropdown: {
    position: "absolute",
    right: "20px",
    top: "60px",
    width: "260px",
    background: "#fff",
    color: "#000",
    borderRadius: "12px",
    padding: "10px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },
  dropdownHeader: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  notificationItem: { padding: "10px", borderRadius: "8px", marginBottom: "5px", cursor: "pointer" },
  clearBtn: { border: "none", background: "red", color: "#fff", padding: "5px 8px", borderRadius: "6px" },

  cards: { display: "flex", gap: "20px", marginTop: "20px" },
  cardOrange: { flex: 1, padding: "20px", borderRadius: "16px", color: "#fff", background: "linear-gradient(135deg,#ff7a18,#ffb347)" },
  cardGreen: { flex: 1, padding: "20px", borderRadius: "16px", color: "#fff", background: "linear-gradient(135deg,#28a745,#5fd068)" },
  cardPink: { flex: 1, padding: "20px", borderRadius: "16px", color: "#fff", background: "linear-gradient(135deg,#e83e8c,#ff6ec4)" },

  grid: { display: "flex", gap: "20px", marginTop: "20px" },
  box: { flex: 1, padding: "20px", borderRadius: "16px", background: "rgba(255,255,255,0.15)", color: "#fff" },

  circle: { position: "relative", width: "120px", margin: "auto" },
  circleText: { position: "absolute", top: "40px", left: "35px", fontWeight: "bold" },

  table: { width: "100%" },
  th: { padding: "10px" },
  td: { padding: "10px" },
};
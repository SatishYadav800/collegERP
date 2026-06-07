import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>College ERP System</h1>
      <p style={styles.subHeading}>
        Select your account type to login
      </p>

      <div style={styles.cardContainer}>
        
        {/* STUDENT */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px) scale(1.03)";
            e.currentTarget.style.boxShadow =
              "0 30px 80px rgba(0,0,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 20px 60px rgba(0,0,0,0.4)";
          }}
        >
          <div style={styles.iconCircle}>🎓</div>
          <h2 style={styles.title}>Student</h2>
          <p style={styles.desc}>
            Access your courses, marks, and attendance
          </p>
          <button
            style={styles.button}
            onClick={() => navigate("/student-login")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            Login as Student
          </button>
        </div>

        {/* FACULTY */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px) scale(1.03)";
            e.currentTarget.style.boxShadow =
              "0 30px 80px rgba(0,0,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 20px 60px rgba(0,0,0,0.4)";
          }}
        >
          <div style={{ ...styles.iconCircle, background: "linear-gradient(135deg, #00c6ff, #0072ff)" }}>
            👨‍🏫
          </div>
          <h2 style={styles.title}>Faculty</h2>
          <p style={styles.desc}>
            Manage your courses and student records
          </p>
          <button
            style={styles.button}
            onClick={() => navigate("/faculty-login")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            Login as Faculty
          </button>
        </div>

        {/* ADMIN */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px) scale(1.03)";
            e.currentTarget.style.boxShadow =
              "0 30px 80px rgba(0,0,0,0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 20px 60px rgba(0,0,0,0.4)";
          }}
        >
          <div style={{ ...styles.iconCircle, background: "linear-gradient(135deg, #ff416c, #ff4b2b)" }}>
            🧑‍💼
          </div>
          <h2 style={styles.title}>Admin</h2>
          <p style={styles.desc}>
            Manage all college operations
          </p>
          <button
            style={styles.button}
            onClick={() => navigate("/admin-login")}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            Login as Admin
          </button>
        </div>
      </div>

      <div style={styles.footer}>
        Don’t have an account?{" "}
        <span
          style={styles.link}
          onClick={() => navigate("/register")}
        >
          Register here
        </span>
        <br />
        <br />
        <span style={styles.link} onClick={() => navigate("/")}>
          ← Back to Home
        </span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "20px",

    backgroundImage: `
      linear-gradient(rgba(88,60,150,0.75), rgba(40,30,80,0.85)),
      url("https://images.unsplash.com/photo-1523240795612-9a054b0db644")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  heading: {
    color: "#fff",
    fontSize: "36px",
    fontWeight: "700",
  },

  subHeading: {
    color: "rgba(255,255,255,0.8)",
    marginBottom: "40px",
  },

  cardContainer: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  card: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    borderRadius: "20px",
    padding: "30px",
    width: "300px",
    textAlign: "center",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
    transition: "all 0.35s ease",
    cursor: "pointer",
  },

  iconCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    margin: "0 auto 15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
  },

  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "10px",
  },

  desc: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.8)",
    marginBottom: "20px",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    color: "#fff",
    fontWeight: "600",
    background: "linear-gradient(135deg, #00c853, #009624)",
    boxShadow: "0 8px 20px rgba(0,200,83,0.4)",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  footer: {
    marginTop: "30px",
    color: "#fff",
    textAlign: "center",
  },

  link: {
    textDecoration: "underline",
    cursor: "pointer",
  },
};
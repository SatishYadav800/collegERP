import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role: "Student",
      });

      const { token, role, userId } = res.data;

      if (role !== "Student") {
        setError("Invalid credentials for Student account");
        setLoading(false);
        return;
      }

      login(token, role, userId || "");
      navigate("/student-dashboard");
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div
        style={styles.card}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
        }}
      >
        <div style={styles.iconContainer}>
          <div style={styles.icon}>👨‍🎓</div>
        </div>

        <h2 style={styles.title}>Student Login</h2>
        <p style={styles.subtitle}>Access your student dashboard</p>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@college.com"
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.border = "1px solid #fff";
                e.target.style.boxShadow =
                  "0 0 10px rgba(255,255,255,0.6)";
              }}
              onBlur={(e) => {
                e.target.style.border =
                  "1px solid rgba(255,255,255,0.3)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.border = "1px solid #fff";
                e.target.style.boxShadow =
                  "0 0 10px rgba(255,255,255,0.6)";
              }}
              onBlur={(e) => {
                e.target.style.border =
                  "1px solid rgba(255,255,255,0.3)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 10px 25px rgba(0,0,0,0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            {loading ? "Logging in..." : "Login as Student"}
          </button>
        </form>

        <div style={styles.footer}>
          <p>
            Don't have an account?{" "}
            <span onClick={() => navigate("/register")} style={styles.link}>
              Register here
            </span>
          </p>
          <p>
            <span onClick={() => navigate("/login")} style={styles.link}>
              ← Back to Login Options
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    overflow: "hidden",

    backgroundImage: `
      linear-gradient(rgba(88,60,150,0.75), rgba(40,30,80,0.85)),
      url("https://images.unsplash.com/photo-1523240795612-9a054b0db644")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",

    animation: "fadeIn 0.8s ease",
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    borderRadius: "16px",
    padding: "32px 24px",
    width: "100%",
    maxWidth: "420px",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    transition: "all 0.4s ease",

    opacity: 0,
    transform: "translateY(40px)",
    animation: "slideUp 0.6s ease forwards",
  },

  iconContainer: {
    textAlign: "center",
    marginBottom: "20px",
  },

  icon: {
    fontSize: "50px",
    filter: "drop-shadow(0 0 10px rgba(255,255,255,0.6))",
  },

  title: {
    color: "#fff",
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "700",
  },

  subtitle: {
    color: "#eee",
    textAlign: "center",
    marginBottom: "24px",
  },

  formGroup: {
    marginBottom: "20px",
  },

  label: {
    color: "#fff",
    fontSize: "14px",
    marginBottom: "6px",
    display: "block",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    outline: "none",
    transition: "all 0.3s ease",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  errorBox: {
    background: "#ff4d4f",
    color: "white",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    fontSize: "13px",
  },

  footer: {
    marginTop: "20px",
    textAlign: "center",
    color: "#eee",
  },

  link: {
    color: "#fff",
    cursor: "pointer",
    textDecoration: "underline",
    fontWeight: "600",
  },
};
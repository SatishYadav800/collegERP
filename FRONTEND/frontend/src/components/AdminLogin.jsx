import { useState, useContext, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const cardRef = useRef();
  const { login } = useContext(AuthContext);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 12;
    const rotateY = (x - centerX) / 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role: "Admin",
      });

      const { token, role, userId } = res.data;

      if (role !== "Admin") {
        setError("Invalid credentials for Admin account");
        return;
      }

      login(token, role, userId || "");
      navigate("/admin-dashboard");

    } catch (err) {
      setError(
        err.response?.data?.error || "Login failed. Please check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div
        ref={cardRef}
        style={styles.card}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* ✨ Glow Border Layer */}
        <div style={styles.glowBorder}></div>

        <div style={styles.iconContainer}>
          <div style={styles.icon}>👨‍💼</div>
        </div>

        <h2 style={styles.title}>Admin Login</h2>
        <p style={styles.subtitle}>Manage college operations</p>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@college.com"
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.border = "1px solid #ff4b2b";
                e.target.style.boxShadow = "0 0 12px rgba(255,75,43,0.6)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #ddd";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.border = "1px solid #ff4b2b";
                e.target.style.boxShadow = "0 0 12px rgba(255,75,43,0.6)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid #ddd";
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
              e.target.style.transform = "scale(1.06)";
              e.target.style.boxShadow = "0 12px 30px rgba(255,75,43,0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            {loading ? "Logging..." : "Login as Admin"}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={styles.warningText}>
            ⚠️ Admin access only - Unauthorized access is prohibited
          </p>

          <p>
            <span onClick={() => navigate("/login")} style={styles.link}>
              ← Back to Login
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
  linear-gradient(rgba(173, 71, 71, 0.45), rgba(0,0,0,0.55)),
  url("https://images.unsplash.com/photo-1523240795612-9a054b0db644")
`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  card: {
    position: "relative",
    padding: "40px 30px",
    width: "100%",
    maxWidth: "400px",
    borderRadius: "22px",
    background: "rgba(138, 0, 0, 0.08)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
    textAlign: "center",
    border: "1px solid rgba(117, 42, 42, 0.15)",
    transition: "all 0.4s ease",

    animation: "slideUp 0.8s ease",
  },

  /* 🔥 Animated Gradient Border */
  glowBorder: {
    position: "absolute",
    inset: "-2px",
    borderRadius: "24px",
    background: "linear-gradient(270deg, #ff416c, #ff4b2b, #ff00cc)",
    backgroundSize: "400% 400%",
    zIndex: -1,
    animation: "gradientMove 6s ease infinite",
  },

  iconContainer: {
    marginBottom: "15px",
  },

  icon: {
    fontSize: "50px",
    filter: "drop-shadow(0 0 12px rgba(255,75,43,0.8))",
  },

  title: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#fff",
  },

  subtitle: {
    fontSize: "14px",
    color: "#ddd",
    marginBottom: "25px",
  },

  formGroup: {
    marginBottom: "18px",
    textAlign: "left",
  },

  label: {
    color: "#fff",
    fontSize: "13px",
    marginBottom: "6px",
    display: "block",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
    background: "rgba(220, 66, 66, 0.9)",
    transition: "all 0.3s ease",
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(45deg, #2941de, #ff4b2b)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "all 0.3s ease",
  },

  errorBox: {
    background: "#ff4d4f",
    color: "#fff",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    fontSize: "13px",
  },

  footer: {
    marginTop: "20px",
    color: "#fff",
  },

  warningText: {
    fontSize: "12px",
    marginBottom: "10px",
    color: "#ffb3b3",
  },

  link: {
    cursor: "pointer",
    textDecoration: "underline",
    fontWeight: "600",
  },
};
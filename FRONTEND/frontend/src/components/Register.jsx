import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Student",
  });

  // 🔥 NEW STATES
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔐 PASSWORD STRENGTH
  const getStrength = (password) => {
    if (password.length < 6) return "Weak";
    if (password.match(/[A-Z]/) && password.match(/[0-9]/)) return "Strong";
    return "Medium";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // 📱 OTP CHECK
    if (otpSent && otp.length !== 6) {
      setError("Invalid OTP");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        otp, // optional send
      });

      setSuccess("Registration successful! Redirecting...");
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "Student",
      });

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.background}></div>

      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join College ERP System</p>

        {error && <div style={styles.errorBox}>{error}</div>}
        {success && <div style={styles.successBox}>{success}</div>}

        <form onSubmit={handleSubmit}>
          {/* NAME */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              style={styles.input}
            />
          </div>

          {/* EMAIL */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={styles.input}
            />
          </div>

          {/* 📱 SEND OTP */}
          <button
            type="button"
            onClick={async () => {
              if (!formData.email) {
                setError("Enter email first");
                return;
              }

  try {
    await axios.post("http://localhost:5000/api/auth/send-otp", {
      email: formData.email,
    });
    setOtpSent(true);
    setSuccess("OTP sent to your email");
  } catch {
    setError("Failed to send OTP");
  }
}}
            style={{ ...styles.button, marginBottom: "10px" }}
          >
            Send OTP
          </button>

          {/* OTP INPUT */}
          {otpSent && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Enter OTP:</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                style={styles.input}
              />
            </div>
          )}

          {/* ROLE */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Role:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={styles.select}
            >
              <option value="Student">Student</option>
              <option value="Faculty">Faculty</option>
            </select>
          </div>

          {/* PASSWORD */}
          <div style={{ ...styles.formGroup, position: "relative" }}>
            <label style={styles.label}>Password:</label>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              style={{ ...styles.input, paddingRight: "40px" }}
            />

            {/* 👁 ICON */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "38px",
                cursor: "pointer",
              }}
            >
              {showPassword ? "🙈" : "👁"}
            </span>

            {/* 🔐 STRENGTH */}
            <p style={{ fontSize: "12px", marginTop: "5px" }}>
              Strength:{" "}
              <span
                style={{
                  color:
                    getStrength(formData.password) === "Strong"
                      ? "lime"
                      : getStrength(formData.password) === "Medium"
                        ? "orange"
                        : "red",
                }}
              >
                {getStrength(formData.password)}
              </span>
            </p>
          </div>

          {/* CONFIRM PASSWORD */}
          <div style={{ ...styles.formGroup, position: "relative" }}>
            <label style={styles.label}>Confirm Password:</label>

            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              style={{ ...styles.input, paddingRight: "40px" }}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "38px",
                cursor: "pointer",
              }}
            >
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          {/* REGISTER */}
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Registering..." : "Register"}
          </button>

          {/* 🔵 GOOGLE LOGIN */}
          <button
            type="button"
            onClick={() =>
              window.location.href = "http://localhost:5000/api/auth/google"
            }
            style={{

              ...styles.button,
              marginTop: "10px",
              background: "#fff",
              color: "#333",
            }}
          >
            Continue with Google
          </button>
        </form>

        <div style={styles.footer}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} style={styles.link}>
            Login here
          </span>{" "}
          |{" "}
          <span onClick={() => navigate("/")} style={styles.link}>
            Back to Home
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "20px",
    overflow: "hidden",
    animation: "fadeIn 1s ease",
  },

  // 🔥 Background Image + Overlay
  background: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,

    backgroundImage: `
    linear-gradient(rgba(88,60,150,0.75), rgba(40,30,80,0.85)),
    url("https://images.unsplash.com/photo-1523240795612-9a054b0db644")
  `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    animation: "zoomBg 20s ease-in-out infinite alternate", // 🔥

    zIndex: 0,
  },

  card: {
    position: "relative",
    zIndex: 1,
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(18px)",
    borderRadius: "20px",
    padding: "40px",
    maxWidth: "500px",
    width: "100%",
    color: "#fff",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
    border: "1px solid rgba(255,255,255,0.2)",

    animation: "slideUp 0.8s ease", // 🔥
  },
  title: {
    fontSize: "26px",
    textAlign: "center",
    fontWeight: "700",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "25px",
    color: "rgba(255,255,255,0.8)",
  },

  formGroup: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "13px",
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

  select: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
  },

  button: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #00c6ff, #0072ff)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  footer: {
    marginTop: "20px",
    textAlign: "center",
  },

  link: {
    color: "#00c6ff",
    cursor: "pointer",
    textDecoration: "underline",
  },

  errorBox: {
    background: "rgba(255,0,0,0.2)",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "10px",
  },

  successBox: {
    background: "rgba(0,255,0,0.2)",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "10px",
  },
};

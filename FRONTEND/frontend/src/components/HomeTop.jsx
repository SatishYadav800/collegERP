import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getResponsiveStyles } from "./homeStyles";
import AIChat from "./Ai";
import Topbar from "./Topbar";


export default function HomeTop() {
  const navigate = useNavigate();
  const [showAI, setShowAI] = useState(false);
  const startListening = () => {
  if (!SpeechRecognition) {
    alert("Voice not supported 😅");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";

  recognition.start();

  recognition.onresult = (event) => {
    const voiceText = event.results[0][0].transcript;
    setInput(voiceText);
  };
};
  const handleAI = () => {
  setShowAI(true);
};
  const [companyOpen, setCompanyOpen] = useState(false);
  const [offsetY, setOffsetY] = useState(0); // 🔥 PARALLAX
  const styles = getResponsiveStyles();

  // 🔥 PARALLAX SCROLL
  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🧲 MAGNETIC EFFECT
  const handleMagnet = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const resetMagnet = (e) => {
    e.currentTarget.style.transform = "translate(0,0)";
  };

  return (
    
    
    <div

      style={{ ...styles.section, ...styles.topSection }}
      className="hero-container"
    >
      {/* TOP BAR */}
      <div style={styles.headerWrapper}>
        {/* TOP BAR */}
        <div style={styles.topBar}>
          <div style={styles.topLeft} />
          <div style={styles.topRight}>
            <a href="#" style={styles.topLink}>
              Product Enquiry
            </a>
            <a href="#" style={{ ...styles.topLink, ...styles.topButton }}>
              Global Relations
            </a>
            <a href="#" style={{ ...styles.topLink, ...styles.topButtonGreen }}>
              Become a Partner
            </a>
            <a href="#" style={{ ...styles.topLink, ...styles.topButton }}>
              We Are Hiring
            </a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <div style={styles.mainNav}>
        <div style={styles.logo}>College ERP</div>

        <div style={styles.navCenter}>
          <div
            className="navItem"
            style={styles.navItem}
            onClick={() => navigate("/")}
          >
            Home
          </div>

          <div
            className="navItem"
            style={styles.navItem}
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            Company
            <div style={styles.caretWrap}>
              {companyOpen && <div style={styles.caret} />}
            </div>
            {companyOpen && (
              <div style={styles.dropdown}>
                <div style={styles.dropdownItem}>About Us</div>
                <div style={styles.dropdownItem}>Customers</div>
                <div style={styles.dropdownItem}>Testimonials</div>
                <div style={styles.dropdownItem}>Mentor Board</div>
                <div style={styles.dropdownItem}>Careers</div>
                <div style={styles.dropdownItem}>M-Initiative</div>
              </div>
            )}
          </div>

          <div className="navItem" style={styles.navItem}>
            Products
          </div>
          <div className="navItem" style={styles.navItem}>
            Education ERP
          </div>
          <div className="navItem" style={styles.navItem}>
            Special Features
          </div>
          <div className="navItem" style={styles.navItem}>
            Resources
          </div>
          <div className="navItem" style={styles.navItem}>
            Contact Us
          </div>
        </div>

        <div style={styles.navRight}>
          <button
            className="magnetic ripple"
            style={{ ...styles.navButton, ...styles.getStarted }}
            onClick={() => navigate("/register")}
            onMouseMove={handleMagnet}
            onMouseLeave={resetMagnet}
          >
            Register
          </button>

          <button
            className="magnetic ripple"
            style={styles.navButton}
            onClick={() => navigate("/login")}
            onMouseMove={handleMagnet}
            onMouseLeave={resetMagnet}
          >
            Login
          </button>
        </div>
      </div>

      {/* OVERLAY */}
      <div className="hero-overlay" />

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.left} className="hero-glass">
          {/* HEADLINE */}
          <motion.h1
            style={styles.headline}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Campus Management Systems For Educational Institutions
          </motion.h1>

          {/* FEATURES */}
          <motion.ul
            style={styles.features}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <li style={styles.featureItem}>
              🎓 Product offerings for all institutions
            </li>
            <li style={styles.featureItem}>⚙️ Full automation system</li>
            <li style={styles.featureItem}>💻 Smart analytics & outcomes</li>
          </motion.ul>

          {/* BUTTONS */}
          <motion.div
            style={styles.ctaRow}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              className="magnetic ripple"
              style={{ ...styles.button, ...styles.request }}
              onMouseMove={handleMagnet}
              onMouseLeave={resetMagnet}
            >
              Request Demo
            </button>

            <button
              className="magnetic ripple"
              style={{ ...styles.button, ...styles.register }}
              onClick={() => navigate("/register")}
              onMouseMove={handleMagnet}
              onMouseLeave={resetMagnet}
            >
              Register
            </button>

            <button
              className="magnetic ripple"
              style={{ ...styles.button, ...styles.login }}
              onClick={() => navigate("/login")}
              onMouseMove={handleMagnet}
              onMouseLeave={resetMagnet}
            >
              Login
            </button>
     <button onClick={handleAI}>🤖 AI</button>
          </motion.div>
        </div>
        {showAI && <AIChat onClose={() => setShowAI(false)} />}

        {/* 🔥 PARALLAX + FLOAT */}
        <div
          style={{
            ...styles.right,
            transform: `translateY(${offsetY * 0.3}px)`,
          }}
          className="float"
        />
      </section>
    </div>
  );
}

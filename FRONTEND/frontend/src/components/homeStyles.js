import erpImage from "../assets/erp1.jpg";

export const getResponsiveStyles = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  return {
    container: {
      position: "relative",
      width: "100%",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      backgroundImage: `url(${erpImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      margin: 0,
      fontFamily: "Inter, Arial, sans-serif",
      color: "#fff",
    },
    section: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      overflow: "auto",
      minHeight: 0,
    },
    topSection: {
      background: "linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.35))",
      flexBasis: "40%",
      flexGrow: 0,
      flexShrink: 0,
    },
    middleSection: {
      background:
        "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      flexBasis: "35%",
      flexGrow: 0,
      flexShrink: 0,
    },
    bottomSection: {
      background:
        "linear-gradient(180deg, rgba(15,20,25,0.95), rgba(26,35,50,0.98))",
      flexBasis: "25%",
      flexGrow: 0,
      flexShrink: 0,
    },
    heroOverlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.1) 100%)",
      zIndex: 1,
    },

    headerWrapper: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 9999,
      transition: "all 0.3s ease",
    },
    topBar: {
      height: 36,
      width: "100%",
      background: "rgba(60, 70, 75, 0.95)", // 👈 glass feel
      backdropFilter: "blur(6px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 18px",
      color: "#fff",
    },
    topLeft: { display: "flex", alignItems: "center", gap: 12 },
    topRight: { display: "flex", alignItems: "center", gap: 12 },
    topLink: {
      color: "#fff",
      textDecoration: "none",
      fontSize: 13,
      opacity: 0.9,
    },
    topButton: { background: "#1ea7d9", padding: "6px 10px", borderRadius: 4 },
    topButtonGreen: {
      background: "#6fbf35",
      padding: "6px 10px",
      borderRadius: 4,
    },
    mainNav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: 70,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 50px",

      background: "rgba(255, 255, 255, 0.85)", // 👈 glass effect
      backdropFilter: "blur(12px)",

      borderBottom: "1px solid rgba(0,0,0,0.05)",
      boxShadow: "0 8px 25px rgba(0,0,0,0.08)",

      zIndex: 9999,
      transition: "all 0.3s ease",
    },
    navCenter: {
      display: "flex",
      gap: 26,
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
    },
    navItem: {
      color: "#333",
      cursor: "pointer",
      position: "relative",
      padding: "8px 6px",
      fontSize: 15,
      fontWeight: 500,
      transition: "all 0.3s ease",
    },

    dropdown: {
      position: "absolute",
      top: 36,
      left: 0,
      background: "#fff",
      boxShadow: "0 8px 28px rgba(0,0,0,0.15)",
      borderRadius: 4,
      overflow: "hidden",
      minWidth: 180,
      zIndex: 40,
    },
    dropdownItem: { padding: "10px 16px", color: "#333", whiteSpace: "nowrap" },
    navRight: { display: "flex", gap: 12, alignItems: "center" },
    navButton: {
      background: "transparent",
      border: "none",
      color: "#333",
      padding: "8px 12px",
      cursor: "pointer",
      fontSize: 14,
    },
    getStarted: {
      background: "#28a745",
      padding: "8px 14px",
      borderRadius: 6,
      color: "white",
      fontWeight: 700,
    },
    caretWrap: {
      display: "inline-block",
      width: 18,
      height: 18,
      marginLeft: 6,
      verticalAlign: "middle",
    },
    caret: {
      width: 0,
      height: 0,
      borderLeft: "8px solid transparent",
      borderRight: "8px solid transparent",
      borderTop: "8px solid #7fc241",
      marginTop: 6,
    },
    logo: {
      fontWeight: "800",
      fontSize: 22,
      color: "#2b7a2b",
      letterSpacing: "1px",
    },
    hero: {
      position: "relative",
      zIndex: 2,
      marginTop: "96px", // 👈 36 + 60
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: isMobile ? "100px 20px 60px" : "120px 60px",
    },
    left: {
      flex: 1,
      maxWidth: isMobile ? "100%" : "55%",
      color: "#fff",
    },
    right: {
      flex: 1,
      maxWidth: isMobile ? "100%" : "40%",
      minHeight: 360,
      marginLeft: 20,
      background: "rgba(255,255,255,0.06)",
      borderRadius: 8,
      backdropFilter: "blur(2px)",
    },
    headline: {
      fontSize: isMobile ? 28 : 46,
      lineHeight: 1.05,
      margin: "0 0 20px",
      fontWeight: 700,
    },
    features: {
      listStyle: "none",
      padding: 0,
      margin: "10px 0 24px",
      color: "#dfeee0",
    },
    featureItem: {
      marginBottom: 12,
      fontSize: isMobile ? 13 : 16,
      display: "flex",
      alignItems: "flex-start",
      gap: 8,
    },
    ctaRow: {
      display: "flex",
      gap: 12,
      alignItems: "center",
      flexWrap: "wrap",
      marginTop: 10,
    },
    button: {
      padding: "12px 20px",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: 14,
    },

    navButton: {
      background: "transparent",
      border: "1px solid rgba(0,0,0,0.1)",
      color: "#333",
      padding: "8px 14px",
      cursor: "pointer",
      fontSize: 14,
      borderRadius: 6,
      transition: "all 0.3s ease",
    },

    getStarted: {
      background: "linear-gradient(135deg, #28a745, #6fbf35)",
      padding: "8px 16px",
      borderRadius: 8,
      color: "white",
      fontWeight: 700,
      border: "none",
      boxShadow: "0 4px 12px rgba(111,191,53,0.4)",
    },
    request: { background: "#6fbf35", color: "white" },
    register: { background: "#1f9cff", color: "white" },
    login: { background: "#0b76d1", color: "white" },
    nepBanner: {
      background: "linear-gradient(135deg, #a8d5ff 0%, #76c7e8 100%)",
      padding: isMobile
        ? "25px 16px"
        : window.innerWidth <= 1024
          ? "35px 30px"
          : "40px 60px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: 20,
      margin: isMobile
        ? "30px 16px"
        : window.innerWidth <= 1024
          ? "40px 30px"
          : "60px 60px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      flexWrap: "wrap",
      gap: isMobile ? 16 : 20,
    },
    nepContent: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      gap: isMobile ? 12 : 20,
      flexWrap: isMobile ? "wrap" : "nowrap",
    },
    nepTitle: {
      fontSize: isMobile ? 18 : window.innerWidth <= 1024 ? 26 : 32,
      fontWeight: 700,
      color: "#1a3a52",
      margin: 0,
      lineHeight: 1.3,
      width: isMobile ? "100%" : "auto",
    },
    nepSubtitle: {
      fontSize: isMobile ? 12 : window.innerWidth <= 1024 ? 14 : 16,
      color: "#2c5aa0",
      margin: isMobile ? "6px 0 0" : "8px 0 0",
      width: isMobile ? "100%" : "auto",
    },
    nepButton: {
      background: "#2d3e50",
      color: "white",
      padding: isMobile ? "10px 18px" : "12px 28px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: isMobile ? 12 : 14,
      whiteSpace: "nowrap",
      minWidth: isMobile ? "100%" : "auto",
    },
    satisfactionSection: {
      padding: isMobile
        ? "40px 16px"
        : window.innerWidth <= 1024
          ? "60px 30px"
          : "80px 60px",
      background:
        "linear-gradient(135deg, #f0f7ff 0%, #e6f3ff 50%, #f0f7ff 100%)",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    },
    satisfactionTitle: {
      fontSize: isMobile ? 22 : window.innerWidth <= 1024 ? 32 : 40,
      fontWeight: 700,
      color: "#333",
      margin: isMobile ? "0 0 20px" : "0 0 30px",
    },
    satisfactionDivider: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "30px 0 40px",
    },
    capIcon: { fontSize: 32, display: "inline-block" },
    testimonialsGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : window.innerWidth <= 1200
          ? "repeat(2, 1fr)"
          : "repeat(5, 1fr)",
      gap: 24,
      margin: "40px 0",
    },
    testimonialsGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : window.innerWidth <= 1200
          ? "repeat(2, 1fr)"
          : "repeat(5, 1fr)",
      gap: 24,
      margin: "40px 0",
    },

    testimonialCard: {
      background: "#ffffff", // ✅ pure white
      padding: isMobile ? "20px" : "28px",
      borderRadius: 16, // smoother corners
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)", // premium shadow
      textAlign: "left",
      border: "1px solid #eee", // subtle border
      transition: "all 0.3s ease",
      cursor: "pointer",
      transform: "translateY(0)",
    },

    testimonialHeader: {
      display: "flex",
      gap: 16,
      marginBottom: 16,
      alignItems: "flex-start",
    },

    profileImage: {
      fontSize: 40,
      minWidth: 56,
    },

    testimonialName: {
      margin: 0,
      fontSize: 16,
      fontWeight: 700,
      color: "#111", // ✅ black (better readability)
      marginBottom: 4,
    },

    testimonialRole: {
      margin: 0,
      fontSize: 13,
      color: "#6fbf35", // keep accent
      fontWeight: 500,
    },

    testimonialText: {
      margin: 0,
      fontSize: 14,
      color: "#333", // ✅ soft black (eye-friendly)
      lineHeight: 1.6,
    },
    readMoreContainer: { textAlign: "center", marginTop: 40 },
    readMoreButton: {
      background: "#6fbf35",
      color: "white",
      padding: "12px 32px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: 16,
    },
    newsletterSection: {
      padding: isMobile ? "40px 20px" : "60px 60px",
      background: "linear-gradient(135deg, #6fbf35 0%, #4a8c2a 100%)",
      textAlign: "center",
      color: "white",
    },
    newsletterTitle: {
      fontSize: isMobile ? 24 : 36,
      fontWeight: 700,
      margin: "0 0 12px",
      color: "white",
    },
    newsletterSubtitle: {
      fontSize: isMobile ? 14 : 16,
      color: "rgba(255,255,255,0.9)",
      margin: "0 0 24px",
    },
    newsletterForm: {
      display: "flex",
      gap: 10,
      maxWidth: 500,
      margin: "0 auto",
      flexWrap: isMobile ? "wrap" : "nowrap",
    },
    newsletterInput: {
      flex: 1,
      padding: "12px 16px",
      borderRadius: 6,
      border: "none",
      fontSize: 15,
      fontFamily: "Inter, Arial, sans-serif",
      minWidth: isMobile ? "100%" : 300,
    },
    newsletterButton: {
      background: "white",
      color: "#6fbf35",
      padding: "12px 24px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: 15,
      whiteSpace: "nowrap",
      transition: "all 0.3s ease",
    },
    floating: {
      position: "fixed",
      left: 18,
      bottom: 18,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      zIndex: 10,
    },
    fab: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 48,
      height: 48,
      borderRadius: 24,
      background: "#2ecc71",
      color: "white",
      textDecoration: "none",
      boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
    },
    footer: {
      background:
        "linear-gradient(135deg, #0f1419 0%, #1a2332 50%, #0f1419 100%)",
      color: "#fff",
      padding: isMobile ? "40px 20px" : "60px 60px",
      marginTop: 0,
      borderTop: "4px solid #6fbf35",
    },
    footerContent: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)",
      gap: isMobile ? 30 : 40,
      marginBottom: 40,
      maxWidth: 1400,
      margin: "0 auto 40px",
    },
    footerColumn: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
    },
    footerTitle: {
      fontSize: 20,
      fontWeight: 700,
      margin: 0,
      marginBottom: 12,
      color: "#6fbf35",
      letterSpacing: 0.5,
    },
    footerSubtitle: {
      fontSize: 16,
      fontWeight: 700,
      margin: 0,
      marginBottom: 12,
      color: "#fff",
      letterSpacing: 0.3,
    },
    footerText: {
      fontSize: 14,
      color: "#c2c9d3",
      lineHeight: 1.7,
      margin: 0,
    },
    footerList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 10,
    },
    footerLink: {
      color: "#c2c9d3",
      textDecoration: "none",
      fontSize: 14,
      transition: "all 0.3s ease",
    },
    contactInfo: {
      fontSize: 13,
      color: "#c2c9d3",
      lineHeight: 1.9,
      margin: 0,
    },
    socialLinks: {
      display: "flex",
      gap: 12,
      marginTop: 12,
    },
    socialLink: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 40,
      height: 40,
      borderRadius: "50%",
      background: "#6fbf35",
      color: "white",
      textDecoration: "none",
      fontSize: 16,
      fontWeight: 700,
      transition: "all 0.3s ease",
    },
    footerDivider: {
      height: 1,
      background:
        "linear-gradient(to right, transparent, #6fbf35, transparent)",
      margin: "30px 0",
      maxWidth: 1400,
      marginLeft: "auto",
      marginRight: "auto",
    },
    footerBottom: {
      borderTop: "1px solid #404854",
      paddingTop: 24,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: isMobile ? "wrap" : "nowrap",
      gap: isMobile ? 16 : 0,
      maxWidth: 1400,
      margin: "0 auto",
    },
    footerCopyright: {
      fontSize: 13,
      color: "#8a92a1",
      fontWeight: 500,
    },
    footerLinks: {
      display: "flex",
      gap: 0,
      alignItems: "center",
      flexWrap: "wrap",
      justifyContent: isMobile ? "center" : "flex-end",
    },
    divider: {
      color: "#6fbf35",
      margin: "0 12px",
      fontWeight: 700,
    },

    // 🔥 STATS SECTION (ADDED)
    statsSection: {
      padding: "80px 60px",
      background: "linear-gradient(135deg, #6ec1e4, #4aa3c0)",
      textAlign: "center",
      color: "white",
    },

    statsTitle: {
      fontSize: 36,
      fontWeight: 700,
      marginBottom: 40,
    },

    statsContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 30,
      flexWrap: "wrap",
    },

    statBig: {
      textAlign: "left",
      marginRight: 20,
    },

    statBigNumber: {
      fontSize: 60,
      fontWeight: 700,
      margin: 0,
    },

    statBigText: {
      fontSize: 18,
      opacity: 0.9,
    },

    statCard: {
      background: "#fff",
      color: "#000",
      padding: "30px 40px",
      borderRadius: 12,
      minWidth: 200,
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },

    statCardDark: {
      background: "rgba(0,0,0,0.7)",
      color: "#fff",
      padding: "30px 40px",
      borderRadius: 12,
      minWidth: 200,
    },

    // 🔥 ERP SECTION (ADDED)
    erpSection: {
      padding: "80px 60px",
      background: "#fff",
      color: "#333",
    },

    erpTitle: {
      textAlign: "center",
      fontSize: 32,
      fontWeight: 700,
      marginBottom: 20,
    },

    erpDesc: {
      textAlign: "center",
      maxWidth: 900,
      margin: "0 auto 30px",
      fontSize: 14,
      lineHeight: 1.6,
      color: "#555",
    },

    erpTabs: {
      display: "flex",
      justifyContent: "center",
      gap: 10,
      marginBottom: 30,
      flexWrap: "wrap",
    },

    erpTab: {
      padding: "8px 16px",
      borderRadius: 20,
      border: "1px solid #ccc",
      background: "#eee",
      cursor: "pointer",
    },

    erpTabActive: {
      padding: "8px 16px",
      borderRadius: 20,
      border: "none",
      background: "#3cb4e7",
      color: "#fff",
      cursor: "pointer",
    },

    erpContent: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 40,
      flexWrap: "wrap",
    },

    erpLeft: {
      flex: 1,
      minWidth: 300,
    },

    erpList: {
      paddingLeft: 20,
      lineHeight: 1.8,
      fontSize: 14,
    },

    erpBtn: {
      marginTop: 20,
      padding: "10px 20px",
      background: "#6fbf35",
      color: "#fff",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
    },

    erpRight: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
    },

    erpImage: {
      maxWidth: "100%",
      height: "auto",
    },
    offersSection: {
      padding: "80px 0",
      background: "#f4f6f9", // 👈 EXACT same light bg
      textAlign: "center",
    },

    offersTitle: {
      fontSize: "32px",
      fontWeight: "700",
      color: "#333",
      marginBottom: "10px",
    },

    offersDesc: {
      fontSize: "15px",
      color: "#666",
      maxWidth: "750px",
      margin: "0 auto 50px",
      lineHeight: "1.6",
    },

    offersGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)", // 👈 3 top + 3 bottom
      gap: "30px",
      maxWidth: "1100px",
      margin: "auto",
    },

    offerCard: {
      background: "#ffffff",
      padding: "35px 25px",
      borderRadius: "14px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
      transition: "0.3s",
      cursor: "pointer",
    },

    icon: {
      fontSize: "36px",
      color: "#6fbf35", // 👈 green icon color
      marginBottom: "15px",
    },

    offerHeading: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#333",
      marginBottom: "10px",
    },

    offerText: {
      fontSize: "14px",
      color: "#666",
      lineHeight: "1.6",
    },

    /* =========================
   🔥 ENQUIRY SECTION STYLES
========================= */

    enquirySection: {
      display: "flex",
      flexWrap: "wrap",
      width: "100%",
    },

    /* LEFT SIDE */
    enquiryLeft: {
      flex: 1,
      position: "relative",
      minHeight: "500px",
    },

    enquiryImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    enquiryOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      background: "rgba(76, 175, 80, 0.9)",
      padding: "40px",
    },

    enquiryOverlayText: {
      color: "#fff",
      fontSize: "28px",
      fontWeight: "700",
      margin: 0,
    },

    /* RIGHT SIDE */
    enquiryRight: {
      flex: 1,
      background: "#2f86a6",
      padding: "50px",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },

    formTitle: {
      fontSize: "20px",
      marginBottom: "20px",
    },

    input: {
      padding: "12px",
      border: "none",
      borderRadius: "4px",
      width: "100%",
    },

    phoneRow: {
      display: "flex",
      gap: "10px",
    },

    countryCode: {
      padding: "10px",
      borderRadius: "4px",
      border: "none",
    },

    phoneInput: {
      flex: 1,
      padding: "12px",
      borderRadius: "4px",
      border: "none",
    },

    checkboxRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
    },

    submitBtn: {
      background: "#8bc34a",
      color: "#fff",
      padding: "12px",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: "600",
      width: "120px",
    },

    /* 🔥 LEADERSHIP SECTION */
    leadershipSection: {
      padding: "100px 60px",
      background: "linear-gradient(135deg, #f8fbff, #eef6ff)",
      textAlign: "center",
    },

    leadershipTitle: {
      fontSize: "36px",
      fontWeight: "700",
      marginBottom: "50px",
      color: "#222",
    },

    /* 🔥 LEADER CARD */
    leaderCard: {
      display: "flex",
      alignItems: "center",
      gap: "40px",
      justifyContent: "center",
      maxWidth: "900px",
      margin: "0 auto 70px",
      background: "#fff",
      padding: "30px",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    },

    leaderImage: {
      width: "180px",
      borderRadius: "12px",
      objectFit: "cover",
    },

    leaderContent: {
      textAlign: "left",
    },

    leaderName: {
      fontSize: "22px",
      fontWeight: "700",
      marginBottom: "6px",
    },

    leaderRole: {
      color: "#3cb4e7",
      marginBottom: "12px",
      fontWeight: "500",
    },

    leaderText: {
      fontSize: "14px",
      color: "#555",
      lineHeight: "1.7",
    },

    /* 🔥 MENTORS */
     /* GRID */
mentorGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "30px",
},

/* CARD */
mentorCardPro: {
  color:"black",
  background: "black",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  cursor: "pointer",
  transition: "all 0.3s ease",
},

/* IMAGE WRAPPER */
imageWrapper: {
  position: "relative",
  height: "260px",
  overflow: "hidden",
},

mentorImgPro: {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  transition: "0.4s",
},

/* 🔥 OVERLAY */
overlay: {
  position: "absolute",
  bottom: 0,
  left: 0,
  width: "100%",
  padding: "15px",
  background:
    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))",
  color: "#fff",
},

overlayName: {
  
  margin: 0,
  fontSize: "16px",
  fontWeight: "600",
},

overlayRole: {
  margin: 0,
  fontSize: "13px",
  opacity: 0.9,
},

/* INFO BELOW */
mentorInfo: {
  padding: "15px",
  textAlign: "center",
},

mentorName: {
  margin: 0,
  fontSize: "16px",
  fontWeight: "600",
},

mentorRole: {
  margin: 0,
  fontSize: "13px",
  color: "#777",
},
    
/* 🔥 CLIENT SECTION */
clientsSection: {
  padding: "80px 20px",
  background: "#f5f5f5",
  textAlign: "center",
  overflow: "hidden",
},

clientsTitle: {
  fontSize: "28px",
  fontWeight: "500",
  color: "#444",
  marginBottom: "10px",
},

dividerWrap: {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "15px",
  marginBottom: "40px",
},

line: {
  width: "80px",
  height: "1px",
  background: "#ccc",
},

capIcon: {
  fontSize: "18px",
  color: "#777",
},

clientsWrapper: {
  maxWidth: "1100px",
  margin: "0 auto",
},

clientsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(6, 1fr)", // 🔥 EXACT layout
  gap: "35px 30px",
  justifyItems: "center",
},

clientCard: {
  width: "140px",
  background: "#fff",
  padding: "20px 10px",
  borderRadius: "10px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
  cursor: "pointer",
},

clientLogo: {
  width: "70px",
  height: "70px",
  objectFit: "contain",
  marginBottom: "10px",
},

clientName: {
  fontSize: "13px",
  color: "#444",
},

viewBtn: {
  marginTop: "50px",
  padding: "12px 30px",
  background: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  fontWeight: "600",
  cursor: "pointer",
},
  };
};
import React, { useState } from "react";
import { Link } from "react-router-dom";


export default function Topbar() {
  const [openProducts, setOpenProducts] = useState(false);
  const [hovered, setHovered] = useState(null);

  const products = [
    "Online Assessment Software",
    "Accreditation Data Management (ADMS)",
    "Digital Evaluation System",
    "CSMS (School Management)",
    "CCMS (College Management)",
    "UAIMS (University Management)",
    "Admission Management",
    "Exam Management",
    "ERP Campus",
    "Student Information System(SIS)",
    "Technical Institute Management",
    "Fees Management System",
  ];

  const navStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.98)",
    height: 72,
    boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
  };

  const container = {
    width: "100%",
    maxWidth: 1200,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    boxSizing: "border-box",
  };

  const logo = { fontWeight: 800, color: "#2a8f2e", fontSize: 22 };

  const menu = { display: "flex", gap: 28, alignItems: "center" };

  const link = {
    color: "#333",
    textDecoration: "none",
    padding: "8px 6px",
    position: "relative",
    display: "inline-block",
  };

  const underline = {
    height: 4,
    width: 46,
    background: "#7ecb3b",
    borderRadius: 2,
    marginTop: 6,
  };

  const mega = {
    position: "absolute",
    top: 72,
    left: 0,
    right: 0,
    background: "white",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    padding: 24,
    display: openProducts ? "block" : "none",
  };

  return (
    <nav style={navStyle}>
      <div style={container}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={logo}>MasterSoft</div>
        </div>

        <div style={menu}>
          <div
            onMouseEnter={() => setHovered("Home")}
            onMouseLeave={() => setHovered(null)}
          >
            <Link to="/" style={link}>
              Home
            </Link>
            {hovered === "Home" && <div style={underline} />}
          </div>

          <div
            onMouseEnter={() => setHovered("Company")}
            onMouseLeave={() => setHovered(null)}
          >
            <a href="#" style={link}>
              Company
            </a>
            {hovered === "Company" && <div style={underline} />}
          </div>

          <div
            style={{ position: "relative" }}
            onMouseEnter={() => {
              setOpenProducts(true);
              setHovered("Products");
            }}
            onMouseLeave={() => {
              setOpenProducts(false);
              setHovered(null);
            }}
          >
            <a href="#" style={link}>
              Products
            </a>
            {hovered === "Products" && <div style={underline} />}

            <div style={mega}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,1fr)",
                  gap: 18,
                }}
              >
                {Array.from({ length: 4 }).map((_, col) => (
                  <ul
                    key={col}
                    style={{ listStyle: "none", padding: 0, margin: 0 }}
                  >
                    {products.slice(col * 3, col * 3 + 3).map((p) => (
                      <li
                        key={p}
                        style={{
                          padding: "10px 6px",
                          color: "#333",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            color: "#00b4e6",
                            fontSize: 20,
                            lineHeight: "18px",
                            marginRight: 6,
                          }}
                        >
                          •
                        </span>
                        <span style={{ marginTop: 1 }}>{p}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          <div
            onMouseEnter={() => setHovered("Education")}
            onMouseLeave={() => setHovered(null)}
          >
            <a href="#" style={link}>
              Education ERP
            </a>
            {hovered === "Education" && <div style={underline} />}
          </div>

          <div
            onMouseEnter={() => setHovered("Special")}
            onMouseLeave={() => setHovered(null)}
          >
            <a href="#" style={link}>
              Special Features
            </a>
            {hovered === "Special" && <div style={underline} />}
          </div>

          <div
            onMouseEnter={() => setHovered("Resources")}
            onMouseLeave={() => setHovered(null)}
          >
            <a href="#" style={link}>
              Resources
            </a>
            {hovered === "Resources" && <div style={underline} />}
          </div>

          <div
            onMouseEnter={() => setHovered("Contact")}
            onMouseLeave={() => setHovered(null)}
          >
            <a href="#" style={link}>
              Contact Us
            </a>
            {hovered === "Contact" && <div style={underline} />}
          </div>
        </div>
      </div>
    </nav>
  );
}

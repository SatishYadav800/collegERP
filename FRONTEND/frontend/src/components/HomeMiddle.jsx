import { useNavigate } from "react-router-dom";
import { getResponsiveStyles } from "./homeStyles";
import { useEffect, useRef, useState } from "react";
import erpImage from "../assets/erp2.png";


export default function HomeMiddle() {
  const navigate = useNavigate();
  const styles = getResponsiveStyles();
  const [activeTab, setActiveTab] = useState("school");

 const handleAI = () => {
  const input = prompt("Ask AI (e.g. 'open college erp')");
  if (!input) return;

  const text = input.toLowerCase();

  if (text.includes("college")) navigate("/college-erp");
  else if (text.includes("school")) navigate("/school-erp");
  else if (text.includes("university")) navigate("/university-erp");
  else if (text.includes("login")) navigate("/login");
  else if (text.includes("register")) navigate("/register");
  else alert("Not understood 😅");
};
  const scrollRef = useRef();
  

  useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top;

      if (top < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  return () => window.removeEventListener("scroll", revealOnScroll);
}, []);
  
  // 🔥 AUTO SCROLL
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current && !scrollRef.current.isDown) {
        scrollRef.current.scrollLeft += 320;
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // 🔥 SCROLL REVEAL
useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach((el) => observer.observe(el));
}, []);
  // 🔥 DRAG FUNCTIONALITY
  const handleMouseDown = (e) => {
    const slider = scrollRef.current;
    slider.isDown = true;
    slider.startX = e.pageX - slider.offsetLeft;
    slider.scrollLeftStart = slider.scrollLeft;
  };

  const handleMouseLeave = () => {
    scrollRef.current.isDown = false;
  };

  const handleMouseUp = () => {
    scrollRef.current.isDown = false;
  };

  const handleMouseMoveCarousel = (e) => {
    const slider = scrollRef.current;
    if (!slider.isDown) return;

    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - slider.startX) * 2;
    slider.scrollLeft = slider.scrollLeftStart - walk;
  };
  // 🔥 3D TILT EFFECT
const handleTilt = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = -(y - centerY) / 12;
  const rotateY = (x - centerX) / 12;

  card.style.transform = `
    perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.05)
  `;
};

const resetTilt = (e) => {
  e.currentTarget.style.transform =
    "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
};

  // 🔥 CARD TILT
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 10;
    const rotateY = (x - centerX) / 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeaveCard = (e) => {
    e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div style={{ ...styles.section, ...styles.middleSection }}>


    
      {/* NEP BANNER */}
      <section style={styles.nepBanner}>
        <div style={styles.nepContent}>
          <div>
            <h2 style={styles.nepTitle}>Is Your Institute Ready For NEP 2020?</h2>
            <p style={styles.nepSubtitle}>
              Stay Ahead with MasterSoft ERP Solutions
            </p>
          </div>
          <button onClick={() => navigate("/register")} style={styles.nepButton}>
            Let's Begin
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
  className="glow-bg reveal"
  style={styles.satisfactionSection}
>
        <h2 style={styles.satisfactionTitle}>
          We Have Over 99% Client Satisfaction Ratings
        </h2>

        {/* 🎡 NETFLIX CAROUSEL */}
        <div
          ref={scrollRef}
          className="carousel"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMoveCarousel}
        >
          {[
            {
              name: "Dr. P. M. Khodke",
              role: "Central Project Advisor",
              text: "ERP system is fully functional.",
              img: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
              name: "Dr. Sadanand Gokhale",
              role: "Dean IIT Madras",
              text: "Excellent services with support.",
              img: "https://randomuser.me/api/portraits/men/45.jpg"
            },
            {
              name: "Dr. Gopal Mugeraya",
              role: "Director NIT Goa",
              text: "All modules active and smooth.",
              img: "https://randomuser.me/api/portraits/men/12.jpg"
            },
            {
              name: "Prof. Rajesh Kumar",
              role: "Vice Principal",
              text: "Transformed our campus.",
              img: "https://randomuser.me/api/portraits/women/22.jpg"
            },
            {
              name: "Dr. Arvind Singh",
              role: "Director Amity",
              text: "Efficiency increased by 70%.",
              img: "https://randomuser.me/api/portraits/men/55.jpg"
            }
          ].map((item, index) => (
            <div
              key={index}
              className="testimonial-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeaveCard}
            >
              <div className="testimonial-inner">

                <div style={styles.testimonialHeader}>
                  <img src={item.img} className="avatar-img" />
                  <div>
                    <h4 style={styles.testimonialName}>{item.name}</h4>
                    <p style={styles.testimonialRole}>{item.role}</p>
                  </div>
                </div>

                <p style={styles.testimonialText}>{item.text}</p>
                <div className="stars">★★★★★</div>

              </div>
            </div>
          ))}
        </div>

        <div style={styles.readMoreContainer}>
          <button style={styles.readMoreButton}>Read More</button>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={styles.newsletterSection}>
        <h2 style={styles.newsletterTitle}>
          Stay Updated with Latest Features & Updates
        </h2>
        <p style={styles.newsletterSubtitle}>Subscribe to our newsletter</p>

        <div style={styles.newsletterForm}>
          <input type="email" placeholder="Enter your email" style={styles.newsletterInput}/>
          <button style={styles.newsletterButton}>Subscribe</button>
        </div>
      </section>
      
       {/* 🔥 KEY STATISTICS (ADDED) */}
<section style={styles.statsSection}>
  <h2 style={styles.statsTitle}>Key Statistics</h2>

  <div style={styles.statsContainer}>
    
    <div style={styles.statBig}>
      <h1 style={styles.statBigNumber}>2000+</h1>
      <p style={styles.statBigText}>Successful Implementations</p>
    </div>

    <div style={styles.statCard}>
      <h2>22+</h2>
      <p>Years Of Experience</p>
    </div>

    <div style={styles.statCard}>
      <h2>10+</h2>
      <p>Million Users</p>
    </div>

    <div style={styles.statCardDark}>
      <h2>400+</h2>
      <p>Team Strength</p>
    </div>

  </div>
</section>
  {/* 🔥 EDUCATION ERP PRODUCTS (ADDED) */}
<section className="reveal" style={styles.erpSection}>

  <h2 style={styles.erpTitle}>Educational ERP Products</h2>

  <p style={styles.erpDesc}>
    MasterSoft Education ERP Software is a cloud-based solution for schools,
    colleges, and universities that automates all major institutional processes.
  </p>

  {/* BUTTONS */}
  <div style={styles.erpTabs}>

  <button
    onClick={() => setActiveTab("school")}
    onDoubleClick={handleAI}
    style={activeTab === "school" ? styles.erpTabActive : styles.erpTab}
  >
    School ERP
  </button>

  <button
    onClick={() => setActiveTab("college")}
    onDoubleClick={handleAI}
    style={activeTab === "college" ? styles.erpTabActive : styles.erpTab}
  > 
    College ERP
  </button>

  <button
    onClick={() => setActiveTab("university")}
    onDoubleClick={handleAI}
    style={activeTab === "university" ? styles.erpTabActive : styles.erpTab}
  >
    University ERP
  </button>

  <button
    onClick={() => setActiveTab("trust")}
    onDoubleClick={handleAI}
    style={activeTab === "trust" ? styles.erpTabActive : styles.erpTab}
  >
    Trust Management
  </button>

</div>
  {/* CONTENT */}
  <div style={styles.erpContent}>
    
    {/* LEFT */}
    <div style={styles.erpLeft}>
  <h3>
    {activeTab === "school" && "School ERP"}
    {activeTab === "college" && "College ERP"}
    {activeTab === "university" && "University ERP"}
    {activeTab === "trust" && "Trust Management"}
  </h3>

  <ul style={styles.erpList}>
    {activeTab === "school" && (
      <>
        <li>✔ Latest Technology & Smart Integration</li>
        <li>✔ Biometric, Mobile Apps, Notifications</li>
        <li>✔ Supports CBSE, ICSE, State Boards</li>
        <li>✔ Improves communication & learning</li>
        <li>✔ AI-based analytics & reports</li>
      </>
    )}

    {activeTab === "college" && (
      <>
        <li>✔ Digitize Student-Faculty lifecycle</li>
        <li>✔ Daily Collection & Accounting Reports</li>
        <li>✔ Accreditation Data Management</li>
        <li>✔ Outcome-Based Education</li>
        <li>✔ Online Fees Collection</li>
      </>
    )}

    {activeTab === "university" && (
      <>
        <li>✔ Centralized University System</li>
        <li>✔ Student & Staff Lifecycle Automation</li>
        <li>✔ Online Admissions</li>
        <li>✔ Examination & Results Management</li>
        <li>✔ College Affiliation System</li>
      </>
    )}

    {activeTab === "trust" && (
      <>
        <li>✔ Multi-campus Management</li>
        <li>✔ Centralized Data Platform</li>
        <li>✔ 24×7 Access</li>
        <li>✔ Smart Analytics Dashboard</li>
        <li>✔ Better Decision Making</li>
      </>
    )}
  </ul>

  <button style={styles.erpBtn}>Read More</button>
</div>

    {/* RIGHT IMAGE (FIXED) */}
<div style={styles.erpRight}>
 <img
  src={erpImage}
  alt="ERP Dashboard"
  style={styles.erpImage}
/>
</div>

  </div>

</section>


{/* 🔥 MASTER SOFT OFFERS SECTION */}
<section style={styles.offersSection}>

  <h2 style={styles.offersTitle}>
    College Educational ERP Offers
  </h2>

  <p style={styles.offersDesc}>
    We offer campus management solutions that improve institutional productivity,
    boost efficiency, and positive outcome ratio by streamlining work processes
    and enabling institutions go paperless.
  </p>

  <div style={styles.offersGrid}>

    {/* CARD 1 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>🗄️</div>
      <h3 style={styles.offerHeading}>Centralized Database</h3>
      <p style={styles.offerText}>
        Centralized management of institutional data enables distinct users
        to manage their respective activities through a single platform.
      </p>
    </div>

    {/* CARD 2 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>💻</div>
      <h3 style={styles.offerHeading}>Absolute Support</h3>
      <p style={styles.offerText}>
        Onsite & Online Support to all users, with roadmaps for implementation
        enable fastest implementation & active participation.
      </p>
    </div>

    {/* CARD 3 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>⚡</div>
      <h3 style={styles.offerHeading}>Quickest ROI</h3>
      <p style={styles.offerText}>
        Fast implementation with streamlined processes gives you a quickest ROI.
      </p>
    </div>

    {/* CARD 4 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>🔒</div>
      <h3 style={styles.offerHeading}>Data Security</h3>
      <p style={styles.offerText}>
        Secure cloud, role-based access, encryption, backups ensuring safety.
      </p>
    </div>

    {/* CARD 5 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>⚙️</div>
      <h3 style={styles.offerHeading}>Easy & Intuitive Solutions</h3>
      <p style={styles.offerText}>
        Easy structure supporting languages & tools helping users navigate easily.
      </p>
    </div>

    {/* CARD 6 */}
    <div style={styles.offerCard}>
      <div style={styles.icon}>📊</div>
      <h3 style={styles.offerHeading}>Dashboards & Reports</h3>
      <p style={styles.offerText}>
        Analytics dashboards for real-time data & better decision-making.
      </p>
    </div>

  </div>

</section>

{/* 🔥 ENQUIRY FORM SECTION */}

<section style={styles.enquirySection}>

  {/* LEFT IMAGE + OVERLAY */}
  <div style={styles.enquiryLeft}>
    <img
      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
      alt="Students"
      style={styles.enquiryImage}
    />

    {/* GREEN OVERLAY TEXT */}
    <div style={styles.enquiryOverlay}>
      <h2 style={styles.enquiryOverlayText}>
        Yes, I Want To <br /> Automate My Campus!
      </h2>
    </div>
  </div>

  {/* RIGHT FORM */}
  <div style={styles.enquiryRight}>

    <h3 style={styles.formTitle}>
      We promise to offer you the best Education ERP,
      smooth implementation and constant support!
    </h3>

    <input type="text" placeholder="Enter Name*" style={styles.input} />

    <input type="email" placeholder="Enter Work Email*" style={styles.input} />

    {/* PHONE FIELD */}
    <div style={styles.phoneRow}>
      <select style={styles.countryCode}>
        <option>India (भारत)</option>
      </select>

      <input type="text" placeholder="+91" style={styles.phoneInput} />
    </div>

    <input type="text" placeholder="Enter Institute" style={styles.input} />

    <select style={styles.input}>
      <option>Please Select</option>
    </select>

    {/* TERMS */}
    <div style={styles.checkboxRow}>
      <input type="checkbox" />
      <span>I agree to Terms and Conditions.</span>
    </div>

    <button style={styles.submitBtn}>Submit</button>

  </div>

</section>

{/* 🔥 PREMIUM LEADERSHIP SECTION */}
<section style={styles.leadershipSection}>

  <h2 style={styles.leadershipTitle}>Leadership</h2>

  <div style={styles.leaderCard}>

    <img
      src="https://randomuser.me/api/portraits/men/60.jpg"
      alt="leader"
      style={styles.leaderImage}
    />

    <div style={styles.leaderContent}>
      <h3 style={styles.leaderName}>Mr. Sham Somani</h3>
      <p style={styles.leaderRole}>Founder & Managing Director</p>

      <p style={styles.leaderText}>
        After completing his BE and M.Tech, Mr. Sham Somani devoted years
        to building ERP systems for educational institutions. His vision
        is to simplify processes and enhance automation in education.
      </p>
    </div>

  </div>

  {/* 🔥 MENTORS */}
  <h3 style={styles.mentorTitle}>Our Mentors</h3>

  <div style={styles.mentorGrid}>
  {[
    {
      name: "Dr. R. Natarajan",
      role: "Former Director IIT",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
    },
    {
      name: "Dr. S. S. Gokhale",
      role: "Former Dean IIT",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
    },
    {
      name: "Prof. Anil Sharma",
      role: "Senior Professor",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    },
    {
      name: "Dr. Meena Kapoor",
      role: "Education Consultant",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
    },
  ].map((m, i) => (
    <div
      key={i}
      style={styles.mentorCardPro}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-10px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      {/* IMAGE */}
      <div style={styles.imageWrapper}>
        <img src={m.img} style={styles.mentorImgPro} />

        {/* 🔥 OVERLAY TEXT */}
        <div style={styles.overlay}>
          <h4 style={styles.overlayName}>{m.name}</h4>
          <p style={styles.overlayRole}>{m.role}</p>
        </div>
      </div>

      {/* 🔥 INFO BELOW (LinkedIn Style) */}
      <div style={styles.mentorInfo}>
        <h4 style={styles.mentorName}>{m.name}</h4>
        <p style={styles.mentorRole}>{m.role}</p>
      </div>
    </div>
  ))}
</div>

</section>
{/* 🔥 OUR ESTEEMED CLIENTS */}
<section style={styles.clientsSection}>

  <h2 style={styles.clientsTitle}>Our Esteemed Clients</h2>

  {/* 🔥 Divider */}
  <div style={styles.dividerWrap}>
    <div style={styles.line}></div>
    <span style={styles.capIcon}>🎓</span>
    <div style={styles.line}></div>
  </div>

  <div style={styles.clientsWrapper}>
    <div style={styles.clientsGrid}>

      {[
        { name: "Mizoram University", domain: "mzu.edu.in" },
        { name: "SVNIT Surat", domain: "svnit.ac.in" },
        { name: "Deccan Education Society", domain: "despune.org" },
        { name: "NIT Srinagar", domain: "nitsri.ac.in" },
        { name: "Ramnarain Ruia College", domain: "ruiacollege.edu" },
        { name: "SVCE Chennai", domain: "svce.ac.in" },

        { name: "SVCE Chennai", domain: "svce.ac.in" },
        { name: "LNMIIT Jaipur", domain: "lnmiit.ac.in" },
        { name: "Nutan Maratha College", domain: "nmcollege.ac.in" },
        { name: "St. Xavier's Group", domain: "sxca.edu.in" },
        { name: "Crescent University", domain: "crescent.education" },
        { name: "SVVV Indore", domain: "svvv.edu.in" },

        { name: "CPU Kota", domain: "poornima.org" },
        { name: "PCE Nagpur", domain: "pce.ac.in" },
        { name: "UTECH Kolkata", domain: "makautwb.ac.in" },
        { name: "MIT AOE Pune", domain: "mitaoe.ac.in" },
        { name: "MAHER Chennai", domain: "maher.ac.in" },
      ].map((item, i) => (
        <div
          key={i}
          style={styles.clientCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow =
              "0 12px 30px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 6px 20px rgba(0,0,0,0.08)";
          }}
        >
          <img
  src={`https://img.logo.dev/${item.domain}`}
  onError={(e) => {
    e.target.src = `https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`;
  }}
/>
          <p style={styles.clientName}>{item.name}</p>
        </div>
      ))}

    </div>
  </div>

  <button style={styles.viewBtn}>View All Clients</button>

</section>
    </div>
  );
}
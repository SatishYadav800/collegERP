import React, { useEffect, useState } from "react";
import { getResponsiveStyles } from "./homeStyles";
import HomeTop from "./HomeTop";
import HomeMiddle from "./HomeMiddle";
import HomeBottom from "./HomeBottom";
import Topbar from "./Topbar";

const Home = () => {
  const styles = getResponsiveStyles();

  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ CURSOR STATE (INSIDE COMPONENT)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  // ✅ CURSOR EFFECT
  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  // ✅ SCROLL REVEAL
  useEffect(() => {
    const revealOnScroll = () => {
      const reveals = document.querySelectorAll(".reveal");

      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    setTimeout(revealOnScroll, 200);

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  const scrollToSection = (i) => {
    document.querySelectorAll(".snap-section")[i].scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      
      <div style={styles.container}>
        {/* SECTIONS */}
        <div className={`snap-section ${activeIndex === 0 ? "active" : ""}`}>
          <HomeTop />
        </div>

        <div className={`snap-section ${activeIndex === 1 ? "active" : ""}`}>
          <HomeMiddle />
        </div>

        <div className={`snap-section ${activeIndex === 2 ? "active" : ""}`}>
          <HomeBottom />
        </div>

        {/* DOT NAVIGATION */}
        <div className="dots">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`dot ${activeIndex === i ? "active" : ""}`}
              onClick={() => scrollToSection(i)}
            />
          ))}
        </div>

        {/* 🔥 CURSOR GLOW (INSIDE RETURN) */}
        <div
          className="cursor-glow"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
          }}
        />
      </div>
    </>
  );
};

export default Home;

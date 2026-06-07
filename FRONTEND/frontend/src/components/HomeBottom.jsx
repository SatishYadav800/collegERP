import { getResponsiveStyles } from "./homeStyles";

export default function HomeBottom() {
  const styles = getResponsiveStyles();

  return (
    <div style={{ ...styles.section, ...styles.bottomSection }}>
      {/* Footer Section */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerColumn}>
            <h3 style={styles.footerTitle}>🎓 MasterSoft</h3>
            <p style={styles.footerText}>
              Leading ERP solutions for educational institutions. Transforming
              campus management with cutting-edge technology and innovative
              features.
            </p>
            <div style={styles.socialLinks}>
              <a href="#" style={styles.socialLink} title="Facebook">
                👨‍💼
              </a>
              <a href="#" style={styles.socialLink} title="Twitter">
                𝕏
              </a>
              <a href="#" style={styles.socialLink} title="LinkedIn">
                💼
              </a>
              <a href="#" style={styles.socialLink} title="YouTube">
                ▶️
              </a>
            </div>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerSubtitle}>📦 Products</h4>
            <ul style={styles.footerList}>
              <li>
                <a href="#" style={styles.footerLink}>
                  🏫 School ERP
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  🎓 College ERP
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  🏛️ University ERP
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  💰 Trust Management
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  💻 Online Learning
                </a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerSubtitle}>🏢 Company</h4>
            <ul style={styles.footerList}>
              <li>
                <a href="#" style={styles.footerLink}>
                  ℹ️ About Us
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  💼 Careers
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  📝 Blog
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  📰 Press
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  📞 Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerSubtitle}>📚 Resources</h4>
            <ul style={styles.footerList}>
              <li>
                <a href="#" style={styles.footerLink}>
                  📖 Documentation
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  🆘 Support Center
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  ❓ FAQs
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  🎥 Video Tutorials
                </a>
              </li>
              <li>
                <a href="#" style={styles.footerLink}>
                  🎤 Webinars
                </a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h4 style={styles.footerSubtitle}>📞 Contact Info</h4>
            <p style={styles.contactInfo}>
              📧 <strong>info@mastersoft.com</strong>
              <br />
              ☎️ <strong>+91-123-456-7890</strong>
              <br />
              📍 <strong>New Delhi, India</strong>
              <br />
              🕒 <strong>Mon-Fri: 9AM - 6PM IST</strong>
            </p>
          </div>
        </div>

        <div style={styles.footerDivider} />

        <div style={styles.footerBottom}>
          <div style={styles.footerCopyright}>
            &copy; 2026 MasterSoft. All Rights Reserved. | Empowering Education
            🎓
          </div>
          <div style={styles.footerLinks}>
            <a href="#" style={styles.footerLink}>
              🔒 Privacy Policy
            </a>
            <span style={styles.divider}>•</span>
            <a href="#" style={styles.footerLink}>
              📋 Terms of Service
            </a>
            <span style={styles.divider}>•</span>
            <a href="#" style={styles.footerLink}>
              🍪 Cookie Policy
            </a>
          </div>
        </div>
      </footer>

      <div style={styles.floating}>
        <a href="tel:+1234567890" style={styles.fab}>
          📞
        </a>
        <a href="mailto:info@example.com" style={styles.fab}>
          ✉️
        </a>
        <a href="#" style={styles.fab}>
          💬
        </a>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function AppLayout({ children }) {

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="app-container">

      <div className={`sidebar-drawer ${menuOpen ? "open" : ""}`}>

  {/* Drawer Header */}
  <div
  className="drawer-header home-link"
  onClick={() => {
    setMenuOpen(false);
    navigate("/");   // or "/" depending on your routing
  }}
>

  <div className="home-icon">
    🏠
  </div>

  <h3 className="drawer-username">Home</h3>
</div>


  <div className="drawer-section-label">Navigation</div>

  <nav className="drawer-nav">

    <Link to="/streams" onClick={() => setMenuOpen(false)} className="drawer-item">
      <span>📚</span> Streams
    </Link>

    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="drawer-item">
      <span>📊</span> Dashboard
    </Link>

    <Link to="/materials" onClick={() => setMenuOpen(false)} className="drawer-item">
      <span>📁</span> Materials
    </Link>

    <Link to="/admin" onClick={() => setMenuOpen(false)} className="drawer-item">
      <span>🛠</span> Admin Panel
    </Link>

    <Link to="/quiz" onClick={() => setMenuOpen(false)} className="drawer-item">
      <span>🛠</span> Prepare
    </Link>
  </nav>

  <hr className="drawer-divider" />

  <div className="drawer-section-label">Account</div>

  <Link to="/login" onClick={() => setMenuOpen(false)} className="drawer-item logout">
    <span>🚪</span> Logout
  </Link>

</div>

{/* Overlay */}
{menuOpen && (
  <div className="drawer-overlay" onClick={() => setMenuOpen(false)} />
)}


      <div className="main-area">

        {/* TOP HEADER */}
        <div className="topbar">

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>

          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            onChange={e => setSearch(e.target.value.toLowerCase())}
          />

          <div className="topbar-right">
            <span className="icon-bell">🔔</span>

            <div className="profile-menu">
              <span className="profile-avatar">M</span>
              <div className="profile-dropdown">
                <p>My Profile</p>
                <p>Settings</p>
                <p>Logout</p>
              </div>
            </div>

            <div className="app-title">Help By Mihir</div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="content-area">
          {children && typeof children === "function"
            ? children(search)
            : children}
        </div>

        {/* GLOBAL FOOTER (now on every page) */}
        <div className="footer-full">
          <div className="footer-inner">

            <div className="footer-group">
              <h3>Help By Mihir</h3>
              <p>
                A learning platform for students to access study materials,
                take quizzes, and track performance.
              </p>
              <p><strong>Address:</strong><br/>ABV-IIITM, Morena Link Road, India</p>

              <div className="social-row">
                <span>🔗</span><span>📘</span><span>📷</span><span>▶️</span>
              </div>
            </div>

            <div className="footer-group">
              <h4>Company</h4>
              <ul>
                <li>About Us</li>
                <li>Contact</li>
                <li>Support</li>
                <li>Terms & Privacy</li>
              </ul>
            </div>

            <div className="footer-group">
              <h4>Study</h4>
              <ul>
                <li>Streams</li>
                <li>Subjects</li>
                <li>Materials</li>
                <li>Quiz Section</li>
              </ul>
            </div>

            <div className="footer-group">
              <h4>Feedback</h4>

              <form className="feedback-form">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Email" />
                <textarea placeholder="Write feedback..." />
                <button type="submit">Submit</button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            © {new Date().getFullYear()} Help By Mihir — All Rights Reserved
          </div>
        </div>

      </div>
    </div>
  );
}

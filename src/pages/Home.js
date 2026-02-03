import AppLayout from "../layout/AppLayout";
import { useEffect, useState } from "react";
import "../styles/home.css";

export default function Home() {

  const images = [
    "https://picsum.photos/seed/1/400/220",
    "https://picsum.photos/seed/2/400/220",
    "https://picsum.photos/seed/3/400/220",
    "https://picsum.photos/seed/4/400/220",
    "https://picsum.photos/seed/5/400/220"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AppLayout>

      {/* PAGE CONTENT CONTAINER */}
      <div className="home-container">

        {/* INTRO + SLIDER */}
        <div className="intro-section">
          <div className="intro-left">
            <h1>Welcome to Help By Mihir</h1>
            <p>
              A smart learning platform where students can download study materials,
              attempt quizzes, track performance, and improve faster through guided learning.
              Designed to support multiple streams, subjects, and self-evaluation.
            </p>
          </div>

          <div className="slider-wrapper">
            <div className="slider-card">
              <img src={images[index]} alt="slide" />
            </div>
          </div>
        </div>

        {/* SKILL DEVELOPMENT FEATURE SECTION */}
        <div className="feature-wrapper">

          <div className="feature-left">
            <h1>Need help when</h1>
            <h1 className="highlight-big">Exam is Coming?</h1>
            <p>
              Connect with trusted experts anytime. Get real answers,
              real guidance, in real time — personalised to your goals.
            </p>
            <button className="cta-btn">Explore Now</button>
          </div>

          <div className="feature-visual">
            <div className="dotted-ring"></div>

            <div className="bubble bubble-1">
              “Hi Everyone, hope you all are doing great…”
            </div>
            <img className="avatar avatar-1" src="https://picsum.photos/seed/a1/110" />

            <div className="bubble bubble-2">
              “On-campus Interview Experience for SDE”
            </div>
            <img className="avatar avatar-2" src="https://picsum.photos/seed/a2/95" />

            <div className="bubble bubble-3">
              “Web3 is trending because innovation is booming…”
            </div>
            <img className="avatar avatar-3" src="https://picsum.photos/seed/a3/100" />
          </div>
        </div>

        {/* FEATURE CARDS ROW */}
        <div className="feature-card-row">
          <div className="feature-card"><span className="icon">👥</span> 1:1 Expert Sessions</div>
          <div className="feature-card"><span className="icon">🗂</span> Personalized Feed</div>
          <div className="feature-card"><span className="icon">💰</span> Flexible & Affordable</div>
          <div className="feature-card"><span className="icon">🔗</span> Build Your Network</div>
        </div>

        {/* TESTIMONIALS */}
        <h2 className="section-title">What Students Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>"This platform helped me structure my study routine. The quizzes are great!"</p>
            <strong>— Riya Sharma</strong>
          </div>
          <div className="testimonial-card">
            <p>"Clean materials and easy navigation. Perfect for quick revision."</p>
            <strong>— Aman Verma</strong>
          </div>
          <div className="testimonial-card">
            <p>"Dashboard analytics helped me understand my weak areas."</p>
            <strong>— Sneha Patel</strong>
          </div>
        </div>

        {/* SUBJECTS */}
        <h2 className="section-title">Subjects Offered</h2>
        <div className="subjects-grid">
          <div className="subject-card">Computer Science</div>
          <div className="subject-card">CyberSecurity</div>
          <div className="subject-card">Information Technology</div>
          <div className="subject-card">Wireless Networking</div>
          <div className="subject-card">IC Design and Technology</div>
          <div className="subject-card">Advanced Machine Learning</div>
          <div className="subject-card">A.I. and Data Science</div>
          <div className="subject-card">Engineering Sciences</div>
        </div>

      </div> {/* END home-container */}
   </AppLayout>
  );
}

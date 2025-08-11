import React from 'react';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaUserGraduate, FaClock, FaCheckCircle } from 'react-icons/fa';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
        <a className="navbar-brand fs-3 fw-bold" href="/">🧠 Study Buddy</a>
        <div className="ms-auto">
          <Link to="/login" className="btn btn-outline-primary me-2">Login</Link>
          <Link to="/register" className="btn btn-primary">Register</Link>
        </div>
      </nav>

      <header className="hero text-center text-white d-flex flex-column justify-content-center align-items-center">
        <h1 className="display-4 fw-bold">Learn Smart. Study Better.</h1>
        <p className="lead">Your personalized digital study companion</p>
        <div className="mt-3">
          <Link to="/login" className="btn btn-warning me-2">Get Started</Link>
          <Link to="/courses" className="btn btn-outline-light">Browse Courses</Link>
        </div>
      </header>

      <section className="features container my-5">
        <h2 className="text-center mb-4">📚 Features</h2>
        <div className="row text-center">
          <div className="col-md-3">
            <FaBookOpen size={40} />
            <h5 className="mt-2">Explore Courses</h5>
            <p>Access curated course materials anytime, anywhere.</p>
          </div>
          <div className="col-md-3">
            <FaUserGraduate size={40} />
            <h5 className="mt-2">Track Progress</h5>
            <p>Monitor your learning and stay motivated.</p>
          </div>
          <div className="col-md-3">
            <FaClock size={40} />
            <h5 className="mt-2">Study Reminders</h5>
            <p>Get reminders and stick to your study schedule.</p>
          </div>
          <div className="col-md-3">
            <FaCheckCircle size={40} />
            <h5 className="mt-2">Take Notes</h5>
            <p>Write and save your own notes for quick revision.</p>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white text-center py-3">
        <small>© 2025 Study Buddy • Contact • Instagram • LinkedIn</small>
      </footer>
    </div>
  );
}

export default LandingPage;
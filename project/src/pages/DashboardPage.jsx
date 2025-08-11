import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState({});
  const navigate = useNavigate();

  const fetchUserAndCourses = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error("No token found. Redirecting...");
      return navigate('/login');
    }

    try {
      // Fetch user data
      const userRes = await axios.get('http://localhost:5000/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!userRes.data || !userRes.data.user) {
        console.error("Invalid user response:", userRes.data);
        return navigate('/login');
      }

      setUser(userRes.data.user);

      // Fetch courses (Updated URL with '/api')
      const courseRes = await axios.get('http://localhost:5000/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setCourses(courseRes.data);

      // Load saved notes
      const savedNotes = JSON.parse(localStorage.getItem('study_notes') || '{}');
      setNotes(savedNotes);
    } catch (error) {
      console.error('Error fetching dashboard data:', error.response?.data || error.message);
      navigate('/login');
    }
  };

  useEffect(() => {
    fetchUserAndCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleNoteChange = (courseId, value) => {
    const updatedNotes = { ...notes, [courseId]: value };
    setNotes(updatedNotes);
    localStorage.setItem('study_notes', JSON.stringify(updatedNotes));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Welcome, {user?.name || 'Loading...'} 👋</h2>
        <button onClick={handleLogout} className="btn btn-danger">Logout</button>
      </div>

      <h4>Your Courses:</h4>
      <div className="row">
        {courses.map((course) => (
          <div className="col-md-12 mb-4" key={course.id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{course.title}</h5>
                <p className="card-text">{course.description}</p>
                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mb-3"
                >
                  Study Now
                </a>

                <h6>📝 Your Notes:</h6>
                <ReactQuill
                  theme="snow"
                  value={notes[course.id] || ''}
                  onChange={(value) => handleNoteChange(course.id, value)}
                  placeholder="Write your notes here..."
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function CoursesPage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/courses')
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>📚 Courses</h2>
      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5>{course.title}</h5>
                <p>{course.description}</p>
                <Link
                  to={`/courses/${course.id}`}
                  className="btn btn-outline-primary mt-2"
                >
                  Study Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursesPage;


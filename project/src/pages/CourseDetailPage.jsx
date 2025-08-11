import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/courses/${id}`).then(res => {
      setCourse(res.data);
    });
  }, [id]);

  if (!course) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <div dangerouslySetInnerHTML={{ __html: course.content }}></div>
      <a href={course.link} target="_blank" rel="noopener noreferrer" className="btn btn-success mt-3">
        Study on {course.title}
      </a>
    </div>
  );
}

export default CourseDetailPage;
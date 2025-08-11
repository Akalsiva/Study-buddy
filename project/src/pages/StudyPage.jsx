import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function StudyPage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [notes, setNotes] = useState('');
  
  useEffect(() => {
    axios.get(`http://localhost:5000/courses/${courseId}`).then(res => {
      setCourse(res.data);
    });
  }, [courseId]);

  const handleNoteSave = () => {
    // For now just log it
    alert('Notes saved: ' + notes);
  };

  if (!course) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div className="mb-4">
        <h5>📄 Course Content</h5>
        <p>👉 Add your video or text content here.</p>
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/watch?v=TAtrPoaJ7gc&list=PLq7VYDtVTlDZrmC9OjTaNTl3Lbzh5Z156"
          title="Course Video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      <div className="mb-4">
        <h5>📝 Take Notes</h5>
        <textarea
          className="form-control"
          rows="5"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Write your notes here..."
        ></textarea>
        <button className="btn btn-success mt-2" onClick={handleNoteSave}>
          Save Notes
        </button>
      </div>
    </div>
  );
}

export default StudyPage;
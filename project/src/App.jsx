import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoursesPage from './pages/CoursesPage';
import DashboardPage from './pages/DashboardPage';
import StudyPage from './pages/StudyPage';
import CourseDetailPage from './pages/CourseDetailPage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/study/:courseId" element={<StudyPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage/>}/>

      </Routes>
    </Router>
  );
}

export default App;
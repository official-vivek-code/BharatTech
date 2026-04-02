import { useState, useEffect } from 'react';
import { useVoice } from '../hooks/useVoice';
import CourseCard from '../components/CourseCard';
import { getCourses } from '../services/api';
import Loader from '../components/Loader';

export default function Courses() {
  const { speak } = useVoice();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    speak("Courses page loaded.");
    getCourses().then(data => {
      setCourses(data);
      setLoading(false);
    });
  }, [speak]);

  if (loading) return <Loader message="Loading courses" />;

  return (
    <div className="py-6">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak("Available Courses")} >
        Available Courses
      </h1>
      <div className="space-y-6">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

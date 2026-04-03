import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useVoice } from '../hooks/useVoice';
import AudioPlayer from '../components/AudioPlayer';
import { getCourseById } from '../services/api';
import Loader from '../components/Loader';

export default function CourseDetails() {
  const { id } = useParams();
  const { speak } = useVoice();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      const courseData = await getCourseById(id);
      if (courseData) {
        setCourse(courseData);
        speak(`${courseData.title} Course Details`);
      }
      setLoading(false);
    };
    fetchCourse();
  }, [id, speak]);

  if (loading) return <Loader message="Loading course details" />;
  
  if (!course) {
    return (
      <div className="py-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-8">Course not found</h1>
      </div>
    );
  }

  return (
    <div className="py-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white mb-2 text-center" tabIndex="0" onFocus={() => speak(`${course.title}`)}>
        {course.title}
      </h1>
      
      <div className="mb-6 text-center text-text-muted">
        <p className="text-lg mb-2">{course.description}</p>
        <p className="text-secondary font-bold">Duration: {course.duration}</p>
        {course.instructor && <p className="text-text-muted">Instructor: {course.instructor}</p>}
        {course.level && <p className="text-text-muted">Level: {course.level}</p>}
      </div>
      
      <div className="w-full max-w-2xl">
        <AudioPlayer title={`${course.title} - Lesson 1: Introduction`} src="/audio/sample.mp3" />
      </div>
    </div>
  );
}

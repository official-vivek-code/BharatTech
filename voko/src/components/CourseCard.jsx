import { useVoice } from '../hooks/useVoice';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  const { speak } = useVoice();
  const courseId = course._id || course.id; // Support both MongoDB _id and regular id

  return (
    <div className="bg-surface border-2 border-slate-600 rounded-xl p-5 shadow-lg mb-6 hover:border-primary transition-colors focus-within:ring-4 focus-within:ring-focus">
      <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
      <p className="text-text-muted text-lg mb-4">{course.description}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-secondary font-bold font-mono bg-secondary-dark/20 px-3 py-1 rounded-md">
          {course.duration}
        </span>
        <Link
          to={`/courses/${courseId}`}
          onClick={() => speak(`Opening course: ${course.title}`)}
          onFocus={() => speak(`Start ${course.title}`)}
          className="bg-primary hover:bg-primary-dark active:bg-blue-900 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 focus:outline-none"
          aria-label={`Start course ${course.title}`}
        >
          <Play size={20} />
          <span>Start Audio Session</span>
        </Link>
      </div>
    </div>
  );
}

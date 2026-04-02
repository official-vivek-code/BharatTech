import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useVoice } from '../hooks/useVoice';
import AudioPlayer from '../components/AudioPlayer';

export default function CourseDetails() {
  const { id } = useParams();
  const { speak } = useVoice();

  // In a real app we'd fetch the course details using id
  const courseTitle = id === 'c1' ? 'Communication Skills Level 1' : 'Sample Course';

  useEffect(() => {
    speak(`${courseTitle} Course Details`);
  }, [speak, courseTitle]);

  return (
    <div className="py-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white mb-8 text-center" tabIndex="0" onFocus={() => speak(`${courseTitle}`)}>
        {courseTitle}
      </h1>
      
      <div className="w-full max-w-2xl">
        <AudioPlayer title={`Lesson 1: Introduction`} src="/audio/sample.mp3" />
      </div>
    </div>
  );
}

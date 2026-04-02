import { useVoice } from '../hooks/useVoice';

export default function Loader({ message = "Loading..." }) {
  const { speak } = useVoice();

  // Optionally read out loading message on mount
  // useEffect(() => { speak(message); }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]" aria-live="polite">
      <div className="w-16 h-16 border-8 border-slate-600 border-t-primary rounded-full animate-spin"></div>
      <p className="mt-6 text-xl font-bold text-white">{message}</p>
    </div>
  );
}

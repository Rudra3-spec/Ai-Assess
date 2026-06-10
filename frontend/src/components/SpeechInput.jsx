import "regenerator-runtime/runtime";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { Mic, Square } from "lucide-react";

const SpeechInput = ({ onSpeechEnd }) => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }

  const handleStop = () => {
    SpeechRecognition.stopListening();
    onSpeechEnd(transcript); // Pass the text to the parent component
  };

  return (
    <div className="p-4 border rounded-xl bg-gray-50">
      <div className="flex gap-4 mb-4">
        <button
          onClick={SpeechRecognition.startListening}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          <Mic size={18} /> Start Speaking
        </button>
        <button
          onClick={handleStop}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          <Square size={18} /> Stop & Save
        </button>
      </div>
      <div className="p-3 bg-white border min-h-[100px] rounded italic text-gray-700">
        {transcript || "Your speech will appear here..."}
      </div>
    </div>
  );
};

export default SpeechInput;

import "regenerator-runtime/runtime";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { Mic, RotateCcw, Square } from "lucide-react";

const SpeechInput = ({ onSpeechEnd }) => {
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">Speech recognition is unavailable in this browser. Use a Chromium-based browser or enter a written response.</p>;
  }

  const stop = async () => {
    await SpeechRecognition.stopListening();
    onSpeechEnd(transcript);
  };

  const reset = () => {
    resetTranscript();
    onSpeechEnd("");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => SpeechRecognition.startListening({ continuous: true })} disabled={listening} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white disabled:opacity-50"><Mic size={17} /> Start</button>
        <button type="button" onClick={stop} disabled={!listening} className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 font-bold text-white disabled:opacity-50"><Square size={17} /> Stop and save</button>
        <button type="button" onClick={reset} className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-600"><RotateCcw size={17} /> Reset</button>
      </div>
      <p className="mt-4 min-h-24 rounded-xl bg-white p-4 text-slate-700">{transcript || (listening ? "Listening..." : "Your transcript will appear here.")}</p>
    </div>
  );
};

export default SpeechInput;

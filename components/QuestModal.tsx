
import React from 'react';

interface QuestModalProps {
  quest: string | null;
  characterName: string;
  onClose: () => void;
}

export const QuestModal: React.FC<QuestModalProps> = ({ quest, characterName, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-title"
    >
      <div 
        className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8 text-center border-2 border-amber-400/50 glowing-container animate-slide-up"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <h2 id="quest-title" className="text-2xl font-bold text-amber-300 mb-2 font-cinzel-decorative">A Quest for {characterName}</h2>
        <p className="text-slate-300 mb-6 whitespace-pre-wrap">{quest || "The threads of fate are still weaving..."}</p>
        <button
          onClick={onClose}
          className="px-6 py-2 bg-amber-500 text-slate-900 font-bold rounded-lg shadow-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300/50 font-cinzel"
          aria-label="Close quest modal"
        >
          Accept the Challenge
        </button>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

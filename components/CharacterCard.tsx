
import React from 'react';
import type { Character } from '../types';
import { getClassIcon } from './classIcons';
import { LoadingSpinner } from './LoadingSpinner';
import { AnimatedStat } from './AnimatedStat';

const StatIconHealth: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1 text-red-400"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const StatIconMana: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1 text-blue-400"><path d="m12 2.69 5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
);
const StatIconStrength: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1 text-yellow-400"><path d="M18 8.65V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7.65c0 1.22.46 2.42 1.3 3.32L9 21.43V15.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v5.93l6.7-6.46c.84-.9 1.3-2.1 1.3-3.32Z"/></svg>
);
const StatIconIntelligence: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1 text-purple-400"><path d="M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M12 11.3A6.8 6.8 0 0 0 5.2 6"/><path d="M12 11.3A6.8 6.8 0 0 1 18.8 6"/><path d="M15 13a3 3 0 1 1-6 0c0-1.5 2.5-3 6 0Z"/><path d="M18.8 13.5A6.8 6.8 0 0 1 12 18"/><path d="M5.2 13.5A6.8 6.8 0 0 0 12 18"/><path d="M12 22a3 3 0 0 1-3-3v-1a3 3 0 1 1 6 0v1a3 3 0 0 1-3 3Z"/></svg>
);
const StatIconCharisma: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-1 text-pink-400"><path d="M8.5 12.5c0-1.5 2.5-3 5-3s5 1.5 5 3c0 1.5-2.5 3-5 3s-5-1.5-5-3z"/><path d="M12 12a5 5 0 0 0-5 5v3h10v-3a5 5 0 0 0-5-5z"/><path d="M12 2a5 5 0 0 0-5 5c0 1.6.8 3 2 4"/><path d="M12 2a5 5 0 0 1 5 5c0 1.6-.8 3-2 4"/></svg>
);


interface CharacterCardProps {
  character: Character;
  portraitUrl: string | null;
  isGeneratingPortrait: boolean;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, portraitUrl, isGeneratingPortrait }) => {
  const Icon = getClassIcon(character.class);

  return (
    <div className="bg-slate-900/60 backdrop-blur-sm p-1 rounded-2xl shadow-2xl w-full animate-fade-in border-2 border-transparent bg-clip-border" 
         style={{'--border-angle': '0deg', backgroundImage: 'linear-gradient(var(--border-angle), #fbbf24, #f59e0b, #d97706)'}}>
      <div className="bg-slate-800 rounded-xl p-6 text-center flex flex-col h-full">
        {/* Portrait Area */}
        <div className="w-full aspect-square bg-slate-900/50 rounded-lg mb-4 flex items-center justify-center overflow-hidden border border-slate-700">
          {isGeneratingPortrait && <LoadingSpinner />}
          {portraitUrl && !isGeneratingPortrait && (
            <img src={portraitUrl} alt={`Portrait of ${character.name}`} className="w-full h-full object-cover animate-fade-in" />
          )}
          {!portraitUrl && !isGeneratingPortrait && (
              <div className="text-slate-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0z"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><path d="M22 12a10 10 0 0 0-10-9.84V12h9.84A10 10 0 0 0 22 12z"/></svg>
              </div>
          )}
        </div>
        
        {/* Name & Class */}
        <div className="flex justify-center items-center mb-1 text-amber-400">
          <Icon className="w-7 h-7 mr-3" />
          <h2 className="text-3xl font-bold text-white tracking-wide font-cinzel">{character.name}</h2>
        </div>
        <p className="text-xl text-slate-400 mb-4 font-cinzel tracking-wider">{character.race} {character.class}</p>

        {/* Backstory */}
        <p className="text-slate-500 text-sm italic h-12">"{character.backstory}"</p>

        {/* Divider */}
        <hr className="border-slate-700 my-4"/>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-2 text-center">
            <div className="flex flex-col items-center">
                <div className="flex items-center"><StatIconHealth /> <AnimatedStat value={character.health} /></div>
                <span className="text-xs text-slate-400">Health</span>
            </div>
            <div className="flex flex-col items-center">
                <div className="flex items-center"><StatIconMana /> <AnimatedStat value={character.mana} /></div>
                <span className="text-xs text-slate-400">Mana</span>
            </div>
            <div className="flex flex-col items-center">
                <div className="flex items-center"><StatIconStrength /> <AnimatedStat value={character.strength} /></div>
                <span className="text-xs text-slate-400">Strength</span>
            </div>
            <div className="flex flex-col items-center">
                <div className="flex items-center"><StatIconIntelligence /> <AnimatedStat value={character.intelligence} /></div>
                <span className="text-xs text-slate-400">Intel</span>
            </div>
            <div className="flex flex-col items-center">
                <div className="flex items-center"><StatIconCharisma /> <AnimatedStat value={character.charisma} /></div>
                <span className="text-xs text-slate-400">Charisma</span>
            </div>
        </div>
        
        <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
          @property --border-angle {
            syntax: '<angle>';
            inherits: true;
            initial-value: 0deg;
          }
          @keyframes rotate-border {
            to { --border-angle: 360deg; }
          }
          div[style*="--border-angle"] {
            animation: rotate-border 5s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
};

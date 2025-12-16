
import React from 'react';
import type { Character } from '../types';
import { getClassIcon } from './classIcons';

interface SavedCharacter extends Character {
  id: string;
  portraitUrl: string | null;
}

interface DeckDisplayProps {
  deck: SavedCharacter[];
}

export const DeckDisplay: React.FC<DeckDisplayProps> = ({ deck }) => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-12 animate-fade-in">
      <h2 className="text-2xl font-bold text-amber-300 mb-4 text-center font-cinzel-decorative">My Deck</h2>
      <div className="flex space-x-4 overflow-x-auto p-4 bg-slate-900/50 rounded-xl border border-slate-700">
        {deck.map(character => {
          const Icon = getClassIcon(character.class);
          return (
            <div key={character.id} className="flex-shrink-0 w-48 bg-slate-800 p-3 rounded-lg shadow-lg border border-slate-600">
              <div className="w-full aspect-square bg-slate-700 rounded-md mb-2 overflow-hidden">
                {character.portraitUrl ? (
                  <img src={character.portraitUrl} alt={character.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500">
                    <Icon className="w-12 h-12" />
                  </div>
                )}
              </div>
              <h3 className="text-white font-bold truncate font-cinzel">{character.name}</h3>
              <p className="text-slate-400 text-sm truncate">{character.race} {character.class}</p>
            </div>
          )
        })}
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

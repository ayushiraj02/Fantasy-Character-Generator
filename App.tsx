
import React, { useState, useCallback } from 'react';
import { generateCharacter, generatePortrait, generateNewBackstory, generateQuestHook } from './services/geminiService';
import type { Character } from './types';
import { CharacterCard } from './components/CharacterCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { DeckDisplay } from './components/DeckDisplay';
import { QuestModal } from './components/QuestModal';

interface SavedCharacter extends Character {
  id: string;
  portraitUrl: string | null;
}

const races = ["Any", "Human", "Elf", "Dwarf", "Orc", "Tiefling", "Dragonkin", "Cyborg", "Vampire", "Halfling", "Ninja", "Samurai"];

const App: React.FC = () => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [portraitUrl, setPortraitUrl] = useState<string | null>(null);
  const [deck, setDeck] = useState<SavedCharacter[]>([]);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [selectedRace, setSelectedRace] = useState<string>('Any');
  const [questHook, setQuestHook] = useState<string | null>(null);
  const [isQuestModalOpen, setIsQuestModalOpen] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingPortrait, setIsGeneratingPortrait] = useState<boolean>(false);
  const [isGeneratingBackstory, setIsGeneratingBackstory] = useState<boolean>(false);
  const [isGeneratingQuest, setIsGeneratingQuest] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCharacter(null);
    setPortraitUrl(null);
    setIsSaved(false);
    setQuestHook(null);
    try {
      const newCharacter = await generateCharacter(selectedRace);
      setCharacter(newCharacter);
    } catch (err) {
      console.error(err);
      setError('Failed to conjure a character. The spirits are restless. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedRace]);

  const handleGeneratePortrait = useCallback(async () => {
    if (!character) return;
    setIsGeneratingPortrait(true);
    setError(null);
    try {
      const newPortraitUrl = await generatePortrait(character);
      setPortraitUrl(newPortraitUrl);
      setIsSaved(false); // Allow re-saving if portrait changes
    } catch (err) {
      console.error(err);
      setError('The magical paint has dried out. Could not generate a portrait. Please try again.');
    } finally {
      setIsGeneratingPortrait(false);
    }
  }, [character]);

  const handleGenerateBackstory = useCallback(async () => {
    if (!character) return;
    setIsGeneratingBackstory(true);
    setError(null);
    try {
        const newBackstory = await generateNewBackstory(character);
        setCharacter(prevChar => prevChar ? { ...prevChar, backstory: newBackstory } : null);
        setIsSaved(false); // Allow re-saving if backstory changes
    } catch (err) {
        console.error(err);
        setError('The threads of fate are tangled. Could not generate a new backstory.');
    } finally {
        setIsGeneratingBackstory(false);
    }
  }, [character]);

  const handleGenerateQuest = useCallback(async () => {
    if (!character) return;
    setIsGeneratingQuest(true);
    setError(null);
    try {
        const newQuestHook = await generateQuestHook(character);
        setQuestHook(newQuestHook);
        setIsQuestModalOpen(true);
    } catch (err) {
        console.error(err);
        setError('The Oracle is silent. Could not divine a quest for this hero.');
    } finally {
        setIsGeneratingQuest(false);
    }
  }, [character]);

  const handleSaveToDeck = useCallback(() => {
    if (!character) return;
    const newSavedCharacter: SavedCharacter = {
      ...character,
      id: `${character.name}-${Date.now()}`,
      portraitUrl: portraitUrl,
    };
    setDeck(prevDeck => [...prevDeck, newSavedCharacter]);
    setIsSaved(true);
  }, [character, portraitUrl]);

  const anyLoading = isLoading || isGeneratingPortrait || isGeneratingBackstory || isGeneratingQuest;

  return (
    <div className="min-h-screen text-white flex flex-col items-center p-4 sm:p-6 lg:p-8 transition-colors duration-500 font-cinzel">
      <div className="w-full max-w-md mx-auto text-center">
        <header className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-300 tracking-wider font-cinzel-decorative" style={{ textShadow: '0 0 8px #f59e0b' }}>
            Fantasy Character Generator
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Unleash AI to forge and visualize your next hero.</p>
        </header>

        <main className="mb-8 min-h-[550px] flex items-center justify-center">
          {isLoading && <LoadingSpinner />}
          {error && <p className="text-red-400 bg-red-900/20 p-4 rounded-lg">{error}</p>}
          {!isLoading && !error && !character && (
            <div className="text-center p-6 border-2 border-dashed border-slate-600 rounded-xl">
              <p className="text-slate-400 text-xl">Your adventure awaits.</p>
              <p className="text-slate-500 mt-2">Click the button to summon a character from the ether.</p>
            </div>
          )}
          {character && <CharacterCard character={character} portraitUrl={portraitUrl} isGeneratingPortrait={isGeneratingPortrait} />}
        </main>

        <footer className="w-full space-y-4">
          <div className="space-y-2">
            <label htmlFor="race-select" className="block text-sm font-medium text-slate-400">Choose a Race</label>
            <select 
              id="race-select"
              value={selectedRace}
              onChange={(e) => setSelectedRace(e.target.value)}
              disabled={anyLoading}
              className="w-full bg-slate-800 border border-slate-600 text-white rounded-lg p-3 focus:ring-amber-500 focus:border-amber-500 transition-colors disabled:opacity-50"
            >
              {races.map(race => <option key={race} value={race}>{race}</option>)}
            </select>
          </div>

          {character && (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleGeneratePortrait}
                disabled={anyLoading}
                className="w-full flex items-center justify-center px-4 py-3 bg-indigo-500 text-white font-bold text-base rounded-lg shadow-lg hover:bg-indigo-400 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-indigo-300/50"
              >
                {isGeneratingPortrait ? (<><LoadingSpinner size="small" /><span className="ml-2">Creating...</span></>) : (portraitUrl ? 'New Portrait' : 'Gen. Portrait')}
              </button>
              <button
                onClick={handleGenerateBackstory}
                disabled={anyLoading}
                className="w-full flex items-center justify-center px-4 py-3 bg-teal-600 text-white font-bold text-base rounded-lg shadow-lg hover:bg-teal-500 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-teal-300/50"
              >
                {isGeneratingBackstory ? (<><LoadingSpinner size="small" /><span className="ml-2">Weaving...</span></>) : ('New Backstory')}
              </button>
            </div>
          )}
           {character && (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleGenerateQuest}
                disabled={anyLoading}
                className="w-full flex items-center justify-center px-4 py-3 bg-purple-600 text-white font-bold text-base rounded-lg shadow-lg hover:bg-purple-500 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-purple-300/50"
              >
                {isGeneratingQuest ? (<><LoadingSpinner size="small" /><span className="ml-2">Divining...</span></>) : ('Gen. Quest Hook')}
              </button>
              <button
                  onClick={handleSaveToDeck}
                  disabled={anyLoading || isSaved}
                  className="w-full flex items-center justify-center px-8 py-3 bg-lime-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-lime-500 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-lime-300/50"
                >
                  {isSaved ? 'Saved' : 'Save'}
              </button>
            </div>
           )}
          <button
            onClick={handleGenerateClick}
            disabled={anyLoading}
            className="w-full flex items-center justify-center px-8 py-4 bg-amber-500 text-slate-900 font-bold text-xl rounded-lg shadow-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-amber-300/50 font-cinzel"
          >
            {isLoading ? (<><LoadingSpinner size="small" /><span className="ml-3">Summoning...</span></>) : (character ? 'Generate New Character' : 'Generate Character')}
          </button>
        </footer>
      </div>
      {deck.length > 0 && <DeckDisplay deck={deck} />}
      {isQuestModalOpen && character && (
        <QuestModal
          quest={questHook}
          characterName={character.name}
          onClose={() => setIsQuestModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;

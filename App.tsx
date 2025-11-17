import React, { useState, useCallback } from 'react';
import { getMoonPhase } from './services/geminiService';
import type { MoonPhaseData } from './types';
import { SearchBar } from './components/SearchBar';
import { MoonDisplay } from './components/MoonDisplay';
import { MoonInfo } from './components/MoonInfo';

const App: React.FC = () => {
  const [location, setLocation] = useState<string>('');
  const [moonData, setMoonData] = useState<MoonPhaseData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchLocation: string) => {
    if (!searchLocation) {
      setError('Please enter a location.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setMoonData(null);
    setLocation(searchLocation);

    try {
      const data = await getMoonPhase(searchLocation);
      setMoonData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-indigo-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        <header className="text-center mb-8 mt-4">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-300 via-white to-slate-400">
            Moon Phase Tracker
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            What does the moon look like from where you are?
          </p>
        </header>

        <main className="w-full flex flex-col items-center gap-8">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />

          <div className="w-full min-h-[400px] flex flex-col justify-center items-center bg-black bg-opacity-20 rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-gray-700">
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4">
                 <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-blue-400"></div>
                 <p className="text-slate-300 text-lg">Gazing at the cosmos...</p>
              </div>
            )}
            {error && <p className="text-red-400 text-center">{error}</p>}
            
            {!isLoading && !error && !moonData && (
              <div className="text-center text-slate-400">
                <p className="text-2xl mb-2">Enter a location to begin</p>
                <p>e.g., "Paris, France", "Tokyo", or "California"</p>
              </div>
            )}

            {moonData && (
              <div className="flex flex-col items-center animate-fade-in w-full">
                <p className="text-slate-300 text-xl mb-4">The Moon over <span className="font-bold text-white">{location}</span></p>
                <MoonDisplay phaseKey={moonData.phaseKey} />
                <MoonInfo phaseName={moonData.phaseName} illumination={moonData.illumination} />

                {moonData.sources && moonData.sources.length > 0 && (
                  <div className="mt-8 pt-4 border-t border-gray-700 w-full max-w-sm text-center">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Sources</h3>
                    <ul className="mt-2 space-y-1 text-xs">
                      {moonData.sources.map((source, index) => (
                        <li key={index} className="truncate">
                          <a
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                            title={source.title}
                          >
                            {source.title || source.uri}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
       <footer className="mt-auto pt-8 text-center text-slate-500 text-sm">
          <p>Powered by Gemini</p>
        </footer>
    </div>
  );
};

export default App;

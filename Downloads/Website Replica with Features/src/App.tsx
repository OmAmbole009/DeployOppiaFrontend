import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LectureBadgeSystem } from './components/LectureBadgeSystem';
import { Leaderboard } from './components/Leaderboard';
import { AchievementStatistics } from './components/AchievementStatistics';
import { ShareAchievements } from './components/ShareAchievements';

export default function App() {
  const [lecturesWatched, setLecturesWatched] = useState(0);
  const [devMode, setDevMode] = useState(false);

  return (
    <div className="min-h-screen bg-gray-200">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 ml-44">
          <div className="max-w-3xl mx-auto space-y-6">
            <LectureBadgeSystem 
              lecturesWatched={lecturesWatched}
              setLecturesWatched={setLecturesWatched}
            />
            
            <Leaderboard currentUserLectures={lecturesWatched} />
            
            <AchievementStatistics lecturesWatched={lecturesWatched} />
            
            <ShareAchievements />
          </div>
        </main>
      </div>

      {/* Dev Mode Toggle */}
      <button
        onClick={() => setDevMode(!devMode)}
        className="fixed bottom-4 left-4 px-3 py-1.5 bg-gray-800 text-white text-sm rounded"
      >
        Dev Mode
      </button>

      {devMode && (
        <div className="fixed bottom-16 left-4 bg-white p-4 rounded shadow-lg">
          <label className="block text-sm mb-2">Lectures Watched: {lecturesWatched}</label>
          <input
            type="range"
            min="0"
            max="10"
            value={lecturesWatched}
            onChange={(e) => setLecturesWatched(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      )}
    </div>
  );
}

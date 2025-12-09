import { GraduationCap, Award } from 'lucide-react';

interface Badge {
  name: string;
  lectures: number;
  icon: string;
  locked: boolean;
}

interface LectureBadgeSystemProps {
  lecturesWatched: number;
  setLecturesWatched: (value: number) => void;
}

export function LectureBadgeSystem({ lecturesWatched, setLecturesWatched }: LectureBadgeSystemProps) {
  const totalLectures = 10;

  const badges: Badge[] = [
    { name: 'Rookie', lectures: 1, icon: '🎓', locked: lecturesWatched < 1 },
    { name: 'Bronze', lectures: 3, icon: '🥉', locked: lecturesWatched < 3 },
    { name: 'Silver', lectures: 5, icon: '🥈', locked: lecturesWatched < 5 },
    { name: 'Gold', lectures: 7, icon: '🥇', locked: lecturesWatched < 7 },
    { name: 'Platinum', lectures: 9, icon: '💎', locked: lecturesWatched < 9 },
    { name: 'Master', lectures: 10, icon: '👑', locked: lecturesWatched < 10 }
  ];

  const currentBadge = badges.filter(b => !b.locked).pop();

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <GraduationCap className="text-gray-700" size={28} />
          <h2 className="text-2xl text-gray-800">Lecture Badge System</h2>
        </div>
        <p className="text-gray-600 text-sm">Watch lectures to unlock achievements!</p>
      </div>

      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-gray-700">Lectures Watched</span>
          <span className="text-blue-600">{lecturesWatched}</span>
        </div>
        <div className="text-gray-600">
          Total Lectures: <span className="text-gray-800">{totalLectures}</span>
        </div>
      </div>

      <div className="relative w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-500"
          style={{ width: `${(lecturesWatched / totalLectures) * 100}%` }}
        />
      </div>

      <div className="bg-yellow-300 rounded-lg p-6 mb-6 text-center">
        <div className="text-sm text-gray-700 mb-2">Current Badge</div>
        <div className="flex items-center justify-center gap-3">
          {currentBadge ? (
            <>
              <span className="text-3xl">{currentBadge.icon}</span>
              <span className="text-xl text-gray-800">{currentBadge.name}</span>
            </>
          ) : (
            <>
              <Award className="text-gray-700" size={28} />
              <span className="text-xl text-gray-800">No Badge Yet</span>
            </>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-center text-gray-800 mb-6">All Badges</h3>
        <div className="grid grid-cols-5 gap-4">
          {badges.slice(0, 5).map((badge) => (
            <div
              key={badge.name}
              className={`text-center p-4 rounded-lg transition-all ${
                badge.locked ? 'bg-gray-50' : 'bg-gray-100'
              }`}
            >
              <div className={`text-4xl mb-2 ${badge.locked ? 'grayscale opacity-40' : ''}`}>
                {badge.icon}
              </div>
              <div className={`text-sm mb-1 ${badge.locked ? 'text-gray-400' : 'text-gray-700'}`}>
                {badge.name}
              </div>
              <div className="text-xs text-gray-500">{badge.lectures} lectures</div>
              <div className={`text-xs mt-1 ${badge.locked ? 'text-gray-400' : 'text-green-600'}`}>
                {badge.locked ? '🔒 Locked' : '✓ Unlocked'}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 flex justify-center">
          <div
            className={`text-center p-4 rounded-lg transition-all w-32 ${
              badges[5].locked ? 'bg-gray-50' : 'bg-gray-100'
            }`}
          >
            <div className={`text-4xl mb-2 ${badges[5].locked ? 'grayscale opacity-40' : ''}`}>
              {badges[5].icon}
            </div>
            <div className={`text-sm mb-1 ${badges[5].locked ? 'text-gray-400' : 'text-gray-700'}`}>
              {badges[5].name}
            </div>
            <div className="text-xs text-gray-500">{badges[5].lectures} lectures</div>
            <div className={`text-xs mt-1 ${badges[5].locked ? 'text-gray-400' : 'text-green-600'}`}>
              {badges[5].locked ? '🔒 Locked' : '✓ Unlocked'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

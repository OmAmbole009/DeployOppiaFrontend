import { Trophy } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  badge: string;
  badges: number;
  points: number;
}

interface LeaderboardProps {
  currentUserLectures: number;
}

export function Leaderboard({ currentUserLectures }: LeaderboardProps) {
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, name: 'StarLearner', badge: '🥇', badges: 15, points: 2500 },
    { rank: 2, name: 'CodeWizard', badge: '🥈', badges: 12, points: 2100 },
    { rank: 3, name: 'MathGenius', badge: '🥉', badges: 10, points: 1800 },
    { rank: 4, name: 'Explorer', badge: '🎓', badges: 5, points: 900 },
    { rank: 5, name: 'You', badge: currentUserLectures >= 1 ? '🎓' : '—', badges: currentUserLectures >= 1 ? 1 : 0, points: currentUserLectures >= 1 ? currentUserLectures * 100 : 0 }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="text-yellow-600" size={24} />
        <h2 className="text-xl text-teal-700">Leaderboard</h2>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 text-xs text-gray-600 uppercase">Rank</th>
            <th className="text-left py-3 px-4 text-xs text-gray-600 uppercase">Learner</th>
            <th className="text-left py-3 px-4 text-xs text-gray-600 uppercase">Badges</th>
            <th className="text-left py-3 px-4 text-xs text-gray-600 uppercase">Points</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardData.map((entry) => (
            <tr
              key={entry.rank}
              className={`border-b border-gray-100 ${
                entry.name === 'You' ? 'bg-teal-50' : ''
              }`}
            >
              <td className="py-3 px-4 text-gray-700">{entry.rank}</td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{entry.badge}</span>
                  <span className={entry.name === 'You' ? 'text-gray-800' : 'text-gray-700'}>
                    {entry.name}
                  </span>
                </div>
              </td>
              <td className="py-3 px-4 text-gray-700">{entry.badges}</td>
              <td className="py-3 px-4 text-gray-700">{entry.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

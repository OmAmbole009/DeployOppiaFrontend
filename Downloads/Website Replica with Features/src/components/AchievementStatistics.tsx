import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface AchievementStatisticsProps {
  lecturesWatched: number;
}

export function AchievementStatistics({ lecturesWatched }: AchievementStatisticsProps) {
  const totalBadges = 6;
  const unlockedBadges = lecturesWatched >= 10 ? 6 : 
                         lecturesWatched >= 9 ? 5 :
                         lecturesWatched >= 7 ? 4 :
                         lecturesWatched >= 5 ? 3 :
                         lecturesWatched >= 3 ? 2 :
                         lecturesWatched >= 1 ? 1 : 0;
  const progress = Math.round((lecturesWatched / 10) * 100);

  const unlockProgressData = [
    { name: 'Unlocked', value: unlockedBadges },
    { name: 'Locked', value: totalBadges - unlockedBadges }
  ];

  const badgeDistributionData = [
    { name: 'Yet', value: totalBadges - unlockedBadges },
    { name: 'Obtained', value: unlockedBadges }
  ];

  const COLORS = ['#E5E7EB', '#3B82F6'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="text-teal-700" size={24} />
        <h2 className="text-xl text-teal-700">Achievement Statistics</h2>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Stats Cards */}
        <div className="bg-teal-800 text-white rounded-lg p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Total Badges</span>
            <span className="text-2xl">{totalBadges}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Unlocked Badges</span>
            <span className="text-2xl">{unlockedBadges}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Progress</span>
            <span className="text-2xl">{progress}%</span>
          </div>
        </div>

        {/* Unlock Progress Pie Chart */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-sm text-gray-700 mb-3">Unlock Progress</div>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie
                data={unlockProgressData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={50}
                dataKey="value"
              >
                {unlockProgressData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Badge Distribution Bar Chart */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-sm text-gray-700 mb-3">Badge Distribution</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={badgeDistributionData}>
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 text-xs text-gray-600">
            <span>Yet</span>
            <span>Obtained</span>
          </div>
        </div>
      </div>
    </div>
  );
}

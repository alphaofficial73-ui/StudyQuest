'use client'

export default function ResultCard({ result }) {
  const profileIcons = {
    'High Performer': '🏆',
    'Struggling but Diligent': '📚',
    'Passive Average': '⚖️',
    'Low Engagement': '⚠️'
  }

  const profileColors = {
    'High Performer': 'from-green-400 to-emerald-600',
    'Struggling but Diligent': 'from-amber-400 to-orange-600',
    'Passive Average': 'from-blue-400 to-blue-600',
    'Low Engagement': 'from-red-400 to-rose-600'
  }

  const profile = result.profile
  const icon = profileIcons[profile] || '🎮'
  const gradient = profileColors[profile] || 'from-purple-400 to-purple-600'

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className={`bg-gradient-to-r ${gradient} rounded-xl p-6 text-white`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{icon}</span>
          <div>
            <h3 className="text-2xl font-bold">{profile}</h3>
            <p className="text-white/80 text-sm">{result.description}</p>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white/10 rounded-lg p-4 border border-white/20">
        <h4 className="text-white font-semibold mb-3">📊 Performance Metrics</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-white">
            <span>Performance Category</span>
            <span className="font-bold">{result.performance_category}</span>
          </div>
          <div className="flex justify-between items-center text-white">
            <span>TOPSIS Score</span>
            <div className="flex items-center gap-2">
              <div className="w-32 bg-white/20 rounded-full h-2">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-600 rounded-full"
                  style={{ width: `${result.topsis_score * 100}%` }}
                />
              </div>
              <span className="font-bold">{result.topsis_score.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white/10 rounded-lg p-4 border border-white/20">
        <h4 className="text-white font-semibold mb-3">
          🎯 Top Recommendations ({result.total_recommendations})
        </h4>
        {result.recommendations.length > 0 ? (
          <div className="space-y-2">
            {result.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="bg-white/10 border-l-4 border-blue-400 pl-3 py-2 rounded"
              >
                <div className="text-white">
                  <span className="font-bold text-blue-300">#{rec.priority}</span>
                  <span className="ml-2">{rec.label}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-green-300 font-semibold">✅ All indicators optimal!</p>
        )}
      </div>

      {/* Quest System Teaser */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-4 text-white border border-white/20">
        <h4 className="font-semibold mb-2">🗺️ Coming Soon: Quest System</h4>
        <p className="text-sm text-white/80">
          Turn recommendations into quests, earn achievements, and level up your character!
        </p>
      </div>
    </div>
  )
}

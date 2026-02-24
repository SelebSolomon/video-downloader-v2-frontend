export default function QualitySelector({ qualities, quality, setQuality, platformColor }) {
  return (
    <div className="mb-8">
      <label className="block text-sm font-semibold mb-3 text-gray-300">
        Select Quality
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {Object.entries(qualities).map(([key, option]) => {
          const isAuto = key === 'auto';
          const isSelected = quality === key;
          
          return (
            <button
              key={key}
              onClick={() => setQuality(key)}
              className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left relative ${
                isSelected
                  ? isAuto
                    ? "bg-gradient-to-br from-blue-500 to-cyan-600 border-blue-400 shadow-lg shadow-blue-500/30 scale-105"
                    : platformColor
                    ? `shadow-lg scale-105`
                    : "bg-gradient-to-br from-red-500 to-pink-600 border-red-400 shadow-lg shadow-red-500/30 scale-105"
                  : "bg-gray-800/50 border-gray-700 hover:border-gray-600 hover:bg-gray-800"
              }`}
              style={isSelected && !isAuto && platformColor ? {
                background: `linear-gradient(to bottom right, ${platformColor}dd, ${platformColor}99)`,
                borderColor: platformColor,
                boxShadow: `0 10px 40px ${platformColor}30`
              } : {}}
            >
              {/* Recommended badge for auto */}
              {isAuto && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  ⭐ Auto
                </div>
              )}
              
              <div className="font-bold text-sm mb-1 flex items-center gap-2">
                {isAuto && <span>✨</span>}
                {option.label}
              </div>
              <div className="text-xs text-gray-300 leading-tight">
                {option.description}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
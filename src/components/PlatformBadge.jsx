export default function PlatformBadge({ platformInfo }) {
  if (!platformInfo) return null;

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-900 border-2 shadow-lg animate-slide-up"
         style={{ borderColor: platformInfo.color }}>
      <span className="text-2xl">{platformInfo.icon}</span>
      <div className="flex flex-col">
        <span className="text-xs text-gray-400">Detected Platform</span>
        <span className="font-bold text-white">{platformInfo.name}</span>
      </div>
    </div>
  );
}
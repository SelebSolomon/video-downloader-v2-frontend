export default function DownloadButton({ loading, onDownload, platformColor }) {
  const defaultGradient = "from-red-600 via-pink-600 to-purple-600 hover:from-red-500 hover:via-pink-500 hover:to-purple-500";
  
  return (
    <button
      onClick={onDownload}
      disabled={loading}
      className={`w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
        platformColor ? '' : `bg-gradient-to-r ${defaultGradient}`
      }`}
      style={platformColor ? {
        background: `linear-gradient(to right, ${platformColor}dd, ${platformColor}aa, ${platformColor}dd)`,
        boxShadow: `0 20px 60px ${platformColor}50`
      } : {}}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-3">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
          Starting Download...
        </span>
      ) : (
        <span className="flex items-center justify-center gap-3">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"/>
          </svg>
          Download to Device
        </span>
      )}
    </button>
  );
}
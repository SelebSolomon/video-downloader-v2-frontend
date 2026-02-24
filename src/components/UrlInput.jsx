export default function UrlInput({ url, setUrl, onAnalyze, analyzing }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-3 text-gray-300">
        Video URL
        <span className="ml-2 text-xs text-gray-500">
          (YouTube, TikTok, Instagram, Facebook, Twitter, Reddit, Vimeo)
        </span>
      </label>
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Paste any video URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && url && onAnalyze) {
              onAnalyze();
            }
          }}
          className="flex-1 px-5 py-4 rounded-2xl bg-gray-800/80 border-2 border-gray-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 transition-all duration-300 text-white placeholder-gray-500 text-sm"
        />
        {onAnalyze && (
          <button
            onClick={onAnalyze}
            disabled={!url || analyzing}
            className="px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {analyzing ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"/>
                </svg>
                Analyze
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
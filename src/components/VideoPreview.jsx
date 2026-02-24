export default function VideoPreview({ videoInfo }) {
  const formatDuration = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatViews = (views) => {
    if (!views) return null;
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`;
    return `${views} views`;
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return null;
    if (bytes >= 1024 * 1024 * 1024) return `~${(bytes / (1024 * 1024 * 1024)).toFixed(1)}GB`;
    if (bytes >= 1024 * 1024) return `~${(bytes / (1024 * 1024)).toFixed(1)}MB`;
    if (bytes >= 1024) return `~${(bytes / 1024).toFixed(1)}KB`;
    return `${bytes}B`;
  };

  if (!videoInfo) return null;

  return (
    <div className="mb-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-6 border-2 backdrop-blur-sm animate-slide-up"
         style={{ borderColor: videoInfo.platformColor + '80' }}>
      <div className="flex gap-6">
        {videoInfo.thumbnail && (
          <div className="relative flex-shrink-0">
            <img
              src={videoInfo.thumbnail}
              alt="Video thumbnail"
              className="w-48 h-28 object-cover rounded-xl shadow-2xl"
            />
            {/* Platform badge overlay */}
            <div className="absolute -top-2 -right-2 text-3xl bg-black/80 rounded-full p-2 border-2"
                 style={{ borderColor: videoInfo.platformColor }}>
              {videoInfo.platformIcon}
            </div>
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold mb-2 line-clamp-2">
            {videoInfo.title}
          </h3>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              {videoInfo.channel}
            </span>
            
            {videoInfo.duration && (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
                </svg>
                {formatDuration(videoInfo.duration)}
              </span>
            )}
            
            {videoInfo.viewCount && (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                </svg>
                {formatViews(videoInfo.viewCount)}
              </span>
            )}

            {videoInfo.filesize && (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"/>
                </svg>
                {formatFileSize(videoInfo.filesize)}
              </span>
            )}
          </div>

          {videoInfo.description && (
            <p className="text-xs text-gray-500 line-clamp-2">
              {videoInfo.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
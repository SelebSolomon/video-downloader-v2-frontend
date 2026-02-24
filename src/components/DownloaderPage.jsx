import { useState } from "react";
import { API_BASE_URL } from "../config";
import UrlInput from "./UrlInput";
import PlatformBadge from "./PlatformBadge";
import VideoPreview from "./VideoPreview";
import QualitySelector from "./QualitySelector";
import DownloadButton from "./DownloadButton";

export default function DownloaderPage() {
  const [url, setUrl] = useState("");
  const [quality, setQuality] = useState("auto");
  const [qualities, setQualities] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  
  // Platform and video info
  const [platform, setPlatform] = useState(null);
  const [platformInfo, setPlatformInfo] = useState(null);
  const [videoInfo, setVideoInfo] = useState(null);

  const analyzeUrl = async () => {
    if (!url) {
      setError("Please enter a video URL");
      return;
    }

    setError("");
    setAnalyzing(true);
    setPlatform(null);
    setPlatformInfo(null);
    setVideoInfo(null);
    setQualities({});

    try {
      const response = await fetch(`${API_BASE_URL}/download/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setPlatform(data.data.platform);
        setPlatformInfo(data.data.platformInfo);
        setQualities(data.data.qualities);
        setVideoInfo(data.data.videoInfo);
        
        // Reset quality to auto for new platform
        setQuality("auto");
      } else {
        setError(data.error || "Failed to analyze URL");
      }
    } catch (err) {
      console.error("Failed to analyze URL:", err);
      setError("Failed to analyze URL. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDownload = () => {
    if (!url) {
      setError("Please enter a video URL");
      return;
    }

    if (!platform) {
      setError("Please analyze the URL first");
      return;
    }

    setError("");
    setLoading(true);

    const form = document.createElement("form");
    form.method = "POST";
    form.action = `${API_BASE_URL}/download/stream`;

    const urlInput = document.createElement("input");
    urlInput.type = "hidden";
    urlInput.name = "url";
    urlInput.value = url;

    const qualityInput = document.createElement("input");
    qualityInput.type = "hidden";
    qualityInput.name = "quality";
    qualityInput.value = quality;

    form.appendChild(urlInput);
    form.appendChild(qualityInput);
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);

    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-block mb-6">
          <div className="text-7xl font-black bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse-slow">
            🌐
          </div>
        </div>
        <h1 className="text-5xl font-black mb-4 tracking-tight">
          Universal Video Downloader
        </h1>
        <p className="text-gray-400 text-lg font-light">
          Download from YouTube, TikTok, Instagram, Facebook & more
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl p-8 border-2 border-gray-800">
        <UrlInput 
          url={url} 
          setUrl={setUrl} 
          onAnalyze={analyzeUrl}
          analyzing={analyzing}
        />

        {/* Platform Badge */}
        {platformInfo && (
          <div className="mb-6 flex justify-center">
            <PlatformBadge platformInfo={platformInfo} />
          </div>
        )}

        {/* Video Info Preview */}
        {videoInfo && <VideoPreview videoInfo={videoInfo} />}

        {/* Quality Selector */}
        {Object.keys(qualities).length > 0 && (
          <QualitySelector 
            qualities={qualities} 
            quality={quality} 
            setQuality={setQuality}
            platformColor={platformInfo?.color}
          />
        )}

        {/* Download Button */}
        {platform && (
          <DownloadButton 
            loading={loading} 
            onDownload={handleDownload}
            platformColor={platformInfo?.color}
          />
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-center animate-shake">
            {error}
          </div>
        )}

        {/* Info Note */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-300 text-sm">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"/>
            </svg>
            <div>
              <strong className="block mb-1">How to use:</strong>
              <ul className="space-y-1 text-xs">
                <li>1. Paste any video URL from supported platforms</li>
                <li>2. Click "Analyze" to detect platform and fetch video info</li>
                <li>3. Choose your preferred quality</li>
                <li>4. Click "Download" to save to your device</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 mb-2">Supported Platforms:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['📺 YouTube', '🎵 TikTok', '📷 Instagram', '👥 Facebook', '🐦 Twitter', '🤖 Reddit', '🎬 Vimeo'].map((p) => (
              <span key={p} className="px-3 py-1 bg-gray-800/50 rounded-full text-xs border border-gray-700">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
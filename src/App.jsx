import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import DownloaderPage from "./components/DownloaderPage";
import AboutPage from "./components/AboutPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float-delayed" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-12">
          <Navigation />
          <Routes>
            <Route path="/" element={<DownloaderPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="relative z-10 mt-20 pb-8 text-center text-gray-500 text-sm">
          <p>Made with ❤️ for the community • Use responsibly</p>
        </footer>
      </div>
    </Router>
  );
}
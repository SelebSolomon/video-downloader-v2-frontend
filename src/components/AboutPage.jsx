import FeatureCard from "./FeatureCard";

export default function AboutPage() {
  const features = [
    {
      icon: "🎯",
      title: "Multiple Qualities",
      description: "From 360p to 1080p, plus audio-only",
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Direct streaming, no server storage",
    },
    {
      icon: "🔒",
      title: "Privacy First",
      description: "No data collection or tracking",
    },
    {
      icon: "💎",
      title: "Free Forever",
      description: "No subscriptions, no hidden fees",
    },
    {
      icon: "📱",
      title: "Mobile Friendly",
      description: "Works on all devices",
    },
    {
      icon: "🎨",
      title: "Beautiful UI",
      description: "Clean, modern interface",
    },
  ];

  const steps = [
    {
      step: 1,
      title: "Paste URL",
      description: "Copy any YouTube video URL and paste it",
    },
    {
      step: 2,
      title: "Choose Quality",
      description: "Select from multiple quality options",
    },
    {
      step: 3,
      title: "Download",
      description: "Video streams directly to your device",
    },
  ];

  const faqs = [
    {
      question: "Is this legal?",
      answer:
        "Downloading videos for personal use is generally acceptable, but respect copyright and YouTube's Terms of Service.",
    },
    {
      question: "Do you store videos?",
      answer:
        "No. Videos stream directly from YouTube to your device. Nothing is stored on our servers.",
    },
    {
      question: "What quality should I choose?",
      answer:
        "480p offers the best balance. Use 1080p for best quality, or 360p for quick downloads on slower connections.",
    },
    {
      question: "Can I download playlists?",
      answer:
        "Currently, only single videos are supported. Playlist support may come in future updates.",
    },
  ];

  const techStack = ["React", "NestJS", "TypeScript", "yt-dlp", "TailwindCSS"];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4 tracking-tight">About</h1>
        <p className="text-gray-400 text-lg font-light">
          Everything you need to know
        </p>
      </div>

      <div className="space-y-6">
        {/* What is this? */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-3xl">🎬</span>
            What is this?
          </h2>
          <p className="text-gray-300 leading-relaxed">
            A fast, simple, and privacy-focused YouTube downloader. No ads, no
            tracking, no data collection. Just paste a YouTube URL, select your
            preferred quality, and download directly to your device.
          </p>
        </div>

        {/* Features */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-3xl">✨</span>
            Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, idx) => (
              <FeatureCard
                key={idx}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-3xl">⚙️</span>
            How it works
          </h2>
          <div className="space-y-4">
            {steps.map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center font-bold">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-3xl">🛠️</span>
            Built with
          </h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-gray-800/50 rounded-full text-sm font-mono border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-3xl">❓</span>
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="pb-4 border-b border-gray-800 last:border-0"
              >
                <h3 className="font-bold mb-2 text-red-400">{faq.question}</h3>
                <p className="text-sm text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

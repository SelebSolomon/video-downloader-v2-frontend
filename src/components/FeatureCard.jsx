export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="p-4 bg-gray-800/30 rounded-2xl">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-bold mb-1">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
  );
}
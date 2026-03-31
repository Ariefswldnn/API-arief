function getIcon(code: number) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "☁️";
  if (code <= 67) return "🌧️";
  return "⛈️";
}

export default function WeatherCard({ time, temp, code }: any) {
  return (
    <div className="bg-white/20 backdrop-blur p-4 rounded-xl text-center">
      <p>{time}</p>
      <p className="text-2xl">{getIcon(code)}</p>
      <p className="font-bold">{temp}°C</p>
    </div>
  );
}
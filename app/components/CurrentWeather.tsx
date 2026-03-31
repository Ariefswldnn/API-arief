function getIcon(code: number) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "☁️";
  if (code <= 67) return "🌧️";
  return "⛈️";
}

function getDesc(code: number) {
  if (code === 0) return "Cerah";
  if (code <= 3) return "Berawan";
  if (code <= 48) return "Mendung";
  if (code <= 67) return "Hujan";
  return "Badai";
}

export default function CurrentWeather({ temp, code, title }: any) {
  return (
    <div className="bg-white/20 backdrop-blur p-6 rounded-xl shadow mb-6 text-center">
      <h2 className="text-xl mb-2">{title}</h2>
      <p className="text-5xl font-bold">{temp}°C</p>
      <p className="text-xl mt-2">
        {getIcon(code)} {getDesc(code)}
      </p>
    </div>
  );
}
"use client";

import { useSearchParams, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import WeatherCard from "../../components/WeatherCard";
import Chart from "../../components/Chart";
import CurrentWeather from "../../components/CurrentWeather";

export default function Detail() {
  const searchParams = useSearchParams();
  const params = useParams();

  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  const name = params?.name;

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!lat || !lon) return;

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    )
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [lat, lon]);

  if (!lat || !lon) return <div className="p-6 text-white">Lokasi tidak ditemukan</div>;
  if (!data) return <div className="p-6 text-white">Loading...</div>;

  // 🔥 REALTIME LOGIC
  const now = new Date();
  const currentHour = now.getHours();

  const currentIndex = data.hourly.time.findIndex((t: string) => {
    return new Date(t).getHours() === currentHour;
  });

  const nextHours = data.hourly.time.slice(currentIndex + 1, currentIndex + 3);

  // 📊 CHART
  const chartData = data.hourly.time
    .slice(currentIndex, currentIndex + 12)
    .map((t: string, i: number) => ({
      time: t.slice(11, 16),
      temp: data.hourly.temperature_2m[currentIndex + i],
    }));

  return (
    <main className="min-h-screen bg-blue-900 text-white p-6">

      <a href="/" className="text-yellow-300">← Kembali</a>

      <h1 className="text-3xl font-bold mt-4">
        🌦️ Cuaca {name}
      </h1>

      <CurrentWeather
        temp={data.hourly.temperature_2m[currentIndex]}
        code={data.hourly.weather_code[currentIndex]}
        title={`Cuaca Sekarang`}
      />

      {/* MAP */}
      <iframe
        className="w-full h-[300px] rounded-xl my-6 shadow-lg"
        src={`https://maps.google.com/maps?q=${lat},${lon}&z=10&output=embed`}
      />

      {/* 📅 HARIAN */}
      <h2 className="text-xl mb-2">📅 Prediksi Harian</h2>
      <div className="grid grid-cols-2 gap-4">
        {data.daily.time.slice(0, 4).map((date: string, i: number) => (
          <div key={i} className="bg-white/20 p-4 rounded-xl text-center">
            <p>{date}</p>
            <p className="font-bold">
              {data.daily.temperature_2m_min[i]}° - {data.daily.temperature_2m_max[i]}°
            </p>
          </div>
        ))}
      </div>

      {/* ⏰ REALTIME */}
      <h2 className="text-xl mt-6 mb-2">⏰ 2 Jam Kedepan</h2>
      <div className="grid grid-cols-2 gap-4">
        {nextHours.map((time: string, i: number) => (
          <WeatherCard
            key={i}
            time={time.slice(11, 16)}
            temp={data.hourly.temperature_2m[currentIndex + 1 + i]}
            code={data.hourly.weather_code[currentIndex + 1 + i]}
          />
        ))}
      </div>

      {/* 📊 CHART */}
      <h2 className="text-xl mt-6 mb-2">📊 Grafik Suhu</h2>
      <Chart data={chartData} />

    </main>
  );
}
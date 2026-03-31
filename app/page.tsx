"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Chart from "./components/Chart";
import CurrentWeather from "./components/CurrentWeather";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [coords, setCoords] = useState<any>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      setCoords({ lat, lon });

      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      )
        .then((res) => res.json())
        .then((json) => setData(json));
    });
  }, []);

  const handleSearch = async (city: string) => {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const data = await res.json();

    if (!data.results) return alert("Kota tidak ditemukan");

    const c = data.results[0];
    router.push(`/city/${c.name}?lat=${c.latitude}&lon=${c.longitude}`);
  };

  if (!data || !coords) return <div className="p-6 text-white">Loading...</div>;

  // 🔥 REALTIME
  const now = new Date();
  const currentHour = now.getHours();

  const currentIndex = data.hourly.time.findIndex((t: string) => {
    return new Date(t).getHours() === currentHour;
  });

  const nextHours = data.hourly.time.slice(currentIndex + 1, currentIndex + 3);

  const chartData = data.hourly.time
    .slice(currentIndex, currentIndex + 12)
    .map((t: string, i: number) => ({
      time: t.slice(11, 16),
      temp: data.hourly.temperature_2m[currentIndex + i],
    }));

  return (
    <main className="min-h-screen bg-blue-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-4">
        🌦️ Cuaca Lokasi Kamu
      </h1>

      <SearchBar onSearch={handleSearch} />

      <CurrentWeather
        temp={data.hourly.temperature_2m[currentIndex]}
        code={data.hourly.weather_code[currentIndex]}
        title="Cuaca Sekarang"
      />

      <iframe
        className="w-full h-[300px] rounded-xl mb-6 shadow-lg"
        src={`https://maps.google.com/maps?q=${coords.lat},${coords.lon}&z=10&output=embed`}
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

      <h2 className="text-xl mt-6 mb-2">📊 Grafik Suhu</h2>
      <Chart data={chartData} />

    </main>
  );
}
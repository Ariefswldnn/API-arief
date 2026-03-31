"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Chart({ data }: any) {
  return (
    <div className="bg-white/20 backdrop-blur p-4 rounded-xl mt-6">
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="time" stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#fff" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
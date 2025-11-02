import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function SpeedLine({ data }) {
  const byRegion = {};
  data.forEach((d) => {
    if (!byRegion[d.region]) byRegion[d.region] = d;
  });
  const rows = Object.values(byRegion).map((r) => ({
    region: r.region,
    avg_speed_kmh: r.avg_speed_kmh || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={rows} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
        <XAxis dataKey="region" stroke="#cbd5f5" tick={{ fontSize: 10 }} />
        <YAxis stroke="#cbd5f5" />
        <Tooltip
          contentStyle={{ background: "#020617", border: "1px solid #1f2937" }}
          labelStyle={{ color: "white" }}
        />
        <Line
          type="monotone"
          dataKey="avg_speed_kmh"
          stroke="#38bdf8"
          strokeWidth={2}
          dot={{ r: 3, stroke: "#0f172a", strokeWidth: 1 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

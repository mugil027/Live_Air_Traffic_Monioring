import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function RegionBar({ data }) {
  // clean data: group by region (if duplicate)
  const byRegion = {};
  data.forEach((d) => {
    if (!byRegion[d.region]) byRegion[d.region] = d;
  });
  const rows = Object.values(byRegion);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={rows} barSize={32} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
        <XAxis dataKey="region" stroke="#cbd5f5" tick={{ fontSize: 10 }} />
        <YAxis stroke="#cbd5f5" />
        <Tooltip
          contentStyle={{ background: "#020617", border: "1px solid #1f2937" }}
          labelStyle={{ color: "white" }}
        />
        <Bar dataKey="active_flights" fill="#38bdf8" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function PhasePie({ data }) {
  let landing = 0,
    takeoff = 0,
    cruise = 0;

  data.forEach((d) => {
    landing += d.landing || 0;
    takeoff += d.taking_off || 0;
    cruise += d.cruise || 0;
  });

  const chartData = [
    { name: "Landing", value: landing },
    { name: "Takeoff", value: takeoff },
    { name: "Cruise", value: cruise },
  ];

  const colors = ["#f97316", "#22c55e", "#6366f1"];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius={40}
          outerRadius={75}
          paddingAngle={4}
        >
          {chartData.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ background: "#020617", border: "1px solid #1f2937" }}
          labelStyle={{ color: "white" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

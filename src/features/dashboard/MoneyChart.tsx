"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface MoneyChartProps {
  totalMoney: number;
  availableMoney: number;
}

const COLORS = ["#22c55e", "#3b82f6"];

export default function MoneyChart({
  totalMoney,
  availableMoney,
}: MoneyChartProps) {
  const committed = Math.max(0, totalMoney - availableMoney);
  const data = [
    { name: "Available", value: availableMoney, fill: COLORS[0] },
    { name: "Committed", value: committed, fill: COLORS[1] },
  ].filter((d) => d.value > 0);

  if (data.length === 0) {
    data.push({ name: "Total", value: totalMoney || 1, fill: COLORS[0] });
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            label={({ name, value }) =>
              `${name}: $${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
            }
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={_.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number | undefined) =>
              value != null
                ? `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                : ""
            }
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

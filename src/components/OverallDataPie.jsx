
import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./OverallDataPie.css";

function OverallDataPie({ records = [] }) {
  const totalIntake = records.reduce(
    (total, record) => total + (Number(record.caloriesIntake) || 0),
    0
  );

  const totalBurned = records.reduce(
    (total, record) => total + (Number(record.caloriesBurned) || 0),
    0
  );

  const hasData = totalIntake > 0 || totalBurned > 0;

  const chartData = [
    { name: "Calories Consumed", value: totalIntake },
    { name: "Calories Burned", value: totalBurned },
  ];

  const COLORS = ["#4CAF50", "#FF9800"];

  return (
    <section className="overall-pie-card">
      <h2>Overall Data</h2>
      <p className="overall-pie-subtitle">
        Total calories consumed vs burned
      </p>

      {hasData ? (
        <div className="overall-pie-chart">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) =>
                  `${Number(value).toLocaleString("en-IN")} kcal`
                }
                contentStyle={{
                  backgroundColor: "#252525",
                  border: "1px solid #444",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />

              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => (
                  <span style={{ color: "#cccccc", fontSize: "13px" }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="overall-pie-empty">
          <p>No calorie data available yet.</p>
          <span>Add fitness records to view your overall chart.</span>
        </div>
      )}

      <div className="overall-pie-totals">
        <div>
          <span className="pie-dot intake-dot"></span>
          <span>Consumed</span>
          <strong>{totalIntake.toLocaleString("en-IN")} kcal</strong>
        </div>

        <div>
          <span className="pie-dot burned-dot"></span>
          <span>Burned</span>
          <strong>{totalBurned.toLocaleString("en-IN")} kcal</strong>
        </div>
      </div>
    </section>
  );
}

export default OverallDataPie;

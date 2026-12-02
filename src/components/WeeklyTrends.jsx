import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./WeeklyTrends.css";

function WeeklyTrends({ records = [] }) {
  const getLocalDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const weeklyData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const dateString = getLocalDateString(date);
    const record = records.find((item) => item.date === dateString);

    weeklyData.push({
      date: dateString,
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      caloriesIntake: record ? Number(record.caloriesIntake) || 0 : 0,
      caloriesBurned: record ? Number(record.caloriesBurned) || 0 : 0,
    });
  }

  // Show the chart only if at least one record belongs
  // to the current 7-day period.
  const hasRecentRecords = records.some((record) =>
    weeklyData.some((day) => day.date === record.date)
  );

  if (!hasRecentRecords) {
    return null;
  }

  return (
    <div className="weekly-trends">
      <h2>Weekly Health Trends</h2>

      <p className="weekly-subtitle">
        Your calorie activity over the last 7 days
      </p>

      <div className="weekly-chart">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="day" stroke="#aaa" />
            <YAxis stroke="#aaa" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#252525",
                border: "1px solid #444",
                borderRadius: "8px",
                color: "#fff",
              }}
            />

            <Legend />

            <Bar
              dataKey="caloriesIntake"
              name="Calories Intake"
              fill="#4CAF50"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="caloriesBurned"
              name="Calories Burned"
              fill="#FF9800"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default WeeklyTrends;

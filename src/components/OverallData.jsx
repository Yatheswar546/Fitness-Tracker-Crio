import React from "react";
import "./OverallData.css";

function OverallData({ records = [] }) {
  const totalIntake = records.reduce(
    (total, record) => total + Number(record.caloriesIntake || 0),
    0
  );

  const totalBurned = records.reduce(
    (total, record) => total + Number(record.caloriesBurned || 0),
    0
  );

  const netCalories = totalIntake - totalBurned;

  const summaryCards = [
    {
      title: "Total Calories Consumed",
      value: totalIntake,
      unit: "kcal",
      color: "intake",
    },
    {
      title: "Total Calories Burned",
      value: totalBurned,
      unit: "kcal",
      color: "burned",
    },
    {
      title: "Net Calories",
      value: netCalories,
      unit: "kcal",
      color: "net",
    },
    {
      title: "Days Tracked",
      value: records.length,
      unit: "days",
      color: "days",
    },
  ];

  return (
    <section className="overall-section">
      <h2>Overall Summary</h2>

      <div className="overall-grid">
        {summaryCards.map((card) => (
          <div className={`overall-card ${card.color}`} key={card.title}>
            <p className="overall-title">{card.title}</p>

            <h3>{card.value.toLocaleString("en-IN")}</h3>

            <span>{card.unit}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OverallData;

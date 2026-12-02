import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import "./RecentStatistics.css";

function RecentStatistics({ records = [], onEdit, onDelete }) {
  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="recent-statistics">
      <h2>Recent Health Statistics</h2>

      {sortedRecords.length === 0 ? (
        <div className="empty-statistics">
          <p>No fitness records available yet.</p>
          <span>Add your first fitness record to get started!</span>
        </div>
      ) : (
        <div className="statistics-table-wrapper">
          <table className="statistics-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Calories Intake</th>
                <th>Calories Burned</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedRecords.map((record) => (
                <tr key={record.date}>
                  <td>{formatDate(record.date)}</td>

                  <td className="intake-value">
                    {Number(record.caloriesIntake).toLocaleString("en-IN")} kcal
                  </td>

                  <td className="burned-value">
                    {Number(record.caloriesBurned).toLocaleString("en-IN")} kcal
                  </td>

                  <td className="description-cell">
                    {record.description || "No description"}
                  </td>

                  <td>
                    <div className="statistics-actions">
                      <button
                        className="edit-action"
                        title="Edit record"
                        aria-label="Edit record"
                        onClick={() => onEdit(record)}
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        className="delete-action"
                        title="Delete record"
                        aria-label="Delete record"
                        onClick={() => onDelete(record.date)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentStatistics;

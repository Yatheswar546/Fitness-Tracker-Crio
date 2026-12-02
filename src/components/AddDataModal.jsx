
import React, { useEffect, useState } from "react";
import "./AddDataModal.css";

function AddDataModal({ isOpen, onClose, onSave, editingRecord }) {
  const getToday = () => {
    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
      .toISOString()
      .split("T")[0];
  };

  const [formData, setFormData] = useState({
    date: getToday(),
    caloriesIntake: "",
    caloriesBurned: "",
    description: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editingRecord) {
      setFormData({
        date: editingRecord.date,
        caloriesIntake: editingRecord.caloriesIntake,
        caloriesBurned: editingRecord.caloriesBurned,
        description: editingRecord.description || "",
      });
    } else {
      setFormData({
        date: getToday(),
        caloriesIntake: "",
        caloriesBurned: "",
        description: "",
      });
    }

    setError("");
  }, [editingRecord, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.date ||
      formData.caloriesIntake === "" ||
      formData.caloriesBurned === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (
      Number(formData.caloriesIntake) < 0 ||
      Number(formData.caloriesBurned) < 0 ||
      !Number.isFinite(Number(formData.caloriesIntake)) ||
      !Number.isFinite(Number(formData.caloriesBurned))
    ) {
      setError("Calories must be valid non-negative numbers.");
      return;
    }

    onSave({
      ...formData,
      caloriesIntake: Number(formData.caloriesIntake),
      caloriesBurned: Number(formData.caloriesBurned),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="fitness-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Update Today's Data</h2>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="caloriesIntake">Calorie Intake:</label>
            <input
              id="caloriesIntake"
              type="number"
              name="caloriesIntake"
              placeholder="Enter Today's Calorie Intake"
              min="0"
              step="1"
              value={formData.caloriesIntake}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="caloriesBurned">Calorie Burned:</label>
            <input
              id="caloriesBurned"
              type="number"
              name="caloriesBurned"
              placeholder="Enter Today's Calorie Burned"
              min="0"
              step="1"
              value={formData.caloriesBurned}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Short Description</label>
            <input
              id="description"
              type="text"
              name="description"
              placeholder="Enter a short description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDataModal;

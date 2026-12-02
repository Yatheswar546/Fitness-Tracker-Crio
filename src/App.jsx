import React, { useState } from "react";
import { useSnackbar } from "notistack";

import "./App.css";

import AddDataModal from "./components/AddDataModal";
import WeeklyTrends from "./components/WeeklyTrends";
import RecentStatistics from "./components/RecentStatistics";
import OverallData from "./components/OverallData";

import OverallDataPie from "./components/OverallDataPie";

import { getRecords, saveRecords, deleteRecord } from "./utils/localStorage";

function App() {
  const { enqueueSnackbar } = useSnackbar();

  // Main application data
  const [records, setRecords] = useState(() => getRecords());

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // Open modal for adding a new record
  const handleAddRecord = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  // Open modal for editing an existing record
  const handleEditRecord = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
  };

  // Add or update a fitness record
  const handleSaveRecord = (newRecord) => {
    let updatedRecords;

    if (editingRecord) {
      // Remove the old record before saving the edited version
      updatedRecords = records.filter(
        (record) => record.date !== editingRecord.date
      );

      // Prevent duplicate dates when editing
      const dateAlreadyExists = updatedRecords.some(
        (record) => record.date === newRecord.date
      );

      if (dateAlreadyExists) {
        enqueueSnackbar("A fitness record already exists for this date.", {
          variant: "warning",
        });
        return;
      }

      updatedRecords = [...updatedRecords, newRecord];

      enqueueSnackbar("Fitness record updated successfully!", {
        variant: "success",
      });
    } else {
      // If a record already exists for this date, replace it
      const existingIndex = records.findIndex(
        (record) => record.date === newRecord.date
      );

      if (existingIndex !== -1) {
        updatedRecords = [...records];
        updatedRecords[existingIndex] = newRecord;
      } else {
        updatedRecords = [...records, newRecord];
      }

      enqueueSnackbar("Fitness record saved successfully!", {
        variant: "success",
      });
    }

    // Update localStorage and React state
    saveRecords(updatedRecords);
    setRecords(updatedRecords);

    handleCloseModal();
  };

  // Delete a fitness record
  const handleDeleteRecord = (date) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this fitness record?"
    );

    if (!confirmed) return;

    const updatedRecords = deleteRecord(date);

    setRecords(updatedRecords);

    enqueueSnackbar("Fitness record deleted successfully!", {
      variant: "success",
    });
  };

  return (
    <main className="app-container">
      {/* Application Header */}
      <header className="app-header">
        <div>
          <h1>Health And Fitness Tracker</h1>
          <p>Track your daily calories and monitor your fitness progress.</p>
        </div>
        
        <h2 className="data-entry-title">Update Today's Data</h2>
        <button
          type="button"
          className="add-record-button"
          onClick={handleAddRecord}
        >
          + Add data
        </button>
      </header>

      {/* Overall Statistics */}
      <section className="dashboard-section">
        <OverallData records={records} />
      </section>

      {/* Weekly Health Trends */}
      <section className="dashboard-section">
        <WeeklyTrends records={records} />
      </section>

      {/* Overall Pie Chart and Recent Records */}
      <section className="bottom-dashboard">
        <OverallDataPie records={records} />

        <RecentStatistics
          records={records}
          onEdit={handleEditRecord}
          onDelete={handleDeleteRecord}
        />
      </section>

      {/* Add / Edit Modal */}
      <AddDataModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveRecord}
        editingRecord={editingRecord}
      />
    </main>
  );
}

export default App;

const STORAGE_KEY = "healthAndFitness";
const OLD_STORAGE_KEY = "fitnessTrackerData";

// Get all saved fitness records
export const getRecords = () => {
  try {
    let records = localStorage.getItem(STORAGE_KEY);

    // Migrate existing records from the previous key
    if (records === null) {
      const oldRecords = localStorage.getItem(OLD_STORAGE_KEY);

      if (oldRecords !== null) {
        records = oldRecords;
        localStorage.setItem(STORAGE_KEY, oldRecords);
      }
    }

    return records ? JSON.parse(records) : [];
  } catch (error) {
    console.error("Error reading fitness records:", error);
    return [];
  }
};

// Save all fitness records
export const saveRecords = (records) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error("Error saving fitness records:", error);
  }
};

// Add or update a record using its date
export const upsertRecord = (newRecord) => {
  const records = getRecords();

  const existingIndex = records.findIndex(
    (record) => record.date === newRecord.date
  );

  if (existingIndex !== -1) {
    records[existingIndex] = newRecord;
  } else {
    records.push(newRecord);
  }

  saveRecords(records);
  return records;
};

// Delete a record using its date
export const deleteRecord = (date) => {
  const records = getRecords().filter((record) => record.date !== date);

  saveRecords(records);
  return records;
};

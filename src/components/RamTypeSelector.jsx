import React, { useState } from "react";

const RamTypeSelector = ({ handleRamChange }) => {
  const ramTypes = ["DDR1", "DDR2", "DDR3", "DDR4", "DDR5", "DDR6"];
  const [selectedRamType, setSelectedRamType] = useState("");

  const handleRamTypeChange = (event) => {
    setSelectedRamType(event.target.value);
    handleRamChange(event.target.value);
  };

  return (
    <div>
      <label htmlFor="ramType">RAM Internal Memory Type: </label>
      <select
        id="ramType"
        value={selectedRamType}
        onChange={handleRamTypeChange}
        required
      >
        <option value="" disabled>
          Select RAM Type
        </option>
        {ramTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
      {selectedRamType && (
        <p>
          <strong>Selected RAM Type:</strong> {selectedRamType}
        </p>
      )}
    </div>
  );
};

export default RamTypeSelector;

import React from 'react';
import RamTypeSelector from './RamTypeSelector';

const RamForm = ({ ram, handleRamChange, handleRamSubmit }) => (
  <div>
    <h2>Add RAM</h2>
    <form onSubmit={handleRamSubmit}>
      <div>
        <label>RAM Model: </label>
        <input
          type="text"
          name="model"
          value={ram.model}
          onChange={handleRamChange}
          placeholder="Enter RAM model"
          maxLength="128"
          required
        />
      </div>
      <div>
        <label>Manufacturer: </label>
        <input
          type="text"
          name="manufacturer"
          value={ram.manufacturer}
          onChange={handleRamChange}
          placeholder="Enter manufacturer"
          maxLength="64"
        />
      </div>
      <div>
        <label>RAM Size (GB): </label>
        <input
          type="number"
          name="ram"
          step="1"
          min="1"
          max="64000"
          value={ram.ram}
          onChange={handleRamChange}
          placeholder="Enter RAM size in GB"
          required
        />
      </div>
      <div>
        <label>Memory Speed (MHz): </label>
        <input
          type="number"
          name="memorySpeed"
          step="1"
          min="400"
          max="15000"
          value={ram.memorySpeed}
          onChange={handleRamChange}
          placeholder="Enter memory speed in MHz"
          required
        />
      </div>
      <div>
        <label>Type: </label>
        <RamTypeSelector handleRamChange={handleRamChange} />
      </div>
      <div>
        <label>Timings: </label>
        <input
          type="text"
          name="timings"
          value={ram.timings}
          onChange={handleRamChange}
          placeholder="Enter timings (e.g., CL16-18)"
          maxLength="32"
          required
        />
      </div>
      <div>
        <label>Channels: </label>
        <input
          type="number"
          name="channels"
          step="1"
          min="1"
          max="8"
          value={ram.channels}
          onChange={handleRamChange}
          placeholder="Enter number of channels"
        />
      </div>
      <button type="submit" style={{marginBottom: "20px"}}>Submit RAM Data</button>
    </form>
  </div>
);

export default RamForm;

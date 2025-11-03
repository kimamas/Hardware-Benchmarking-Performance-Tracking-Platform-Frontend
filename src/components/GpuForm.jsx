import React from 'react';

const GpuForm = ({ gpu, handleGpuChange, handleGpuSubmit }) => (
  <div>
    <h2>Add GPU</h2>
    <form onSubmit={handleGpuSubmit}>
      <div>
        <label>GPU Model: </label>
        <input
          type="text"
          name="model"
          value={gpu.model}
          onChange={handleGpuChange}
          placeholder="Enter GPU model"
          required
        />
      </div>
      <div>
        <label>Manufacturer: </label>
        <input
          type="text"
          name="manufacturer"
          value={gpu.manufacturer}
          onChange={handleGpuChange}
          placeholder="Enter manufacturer"
        />
      </div>
      <div>
        <label>RAM (GB): </label>
        <input
          type="number"
          name="ram"
          min="1"
          max="200"
          value={gpu.ram}
          onChange={handleGpuChange}
          placeholder="Enter RAM size in GB"
          required
        />
      </div>
      <div>
        <label>Clock Speed (MHz): </label>
        <input
          type="number"
          name="clockSpeed"
          min="250"
          max="25000"
          step="1"
          value={gpu.clockSpeed}
          onChange={handleGpuChange}
          placeholder="Enter clock speed in MHz"
          required
        />
      </div>
      <div>
        <label>Turbo Speed (MHz): </label>
        <input
          type="number"
          name="turboSpeed"
          min="250"
          max="25000"
          step="1"
          value={gpu.turboSpeed}
          onChange={handleGpuChange}
          placeholder="Enter turbo speed in MHz"
          required
        />
      </div>
      <button type="submit" style={{marginBottom: "20px"}}>Submit GPU Data</button>
    </form>
  </div>
);

export default GpuForm;

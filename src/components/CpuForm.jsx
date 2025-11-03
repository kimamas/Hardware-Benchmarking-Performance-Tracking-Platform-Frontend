import React from 'react';

const CpuForm = ({ cpu, handleCpuChange, handleCpuSubmit }) => (
  <div>
    <h2>Add CPU</h2>
    <form onSubmit={handleCpuSubmit}>
      <div>
        <label>CPU Model: </label>
        <input
          type="text"
          name="model"
          value={cpu.model}
          onChange={handleCpuChange}
          placeholder="Enter CPU model"
          required
        />
      </div>
      <div>
        <label>Manufacturer: </label>
        <input
          type="text"
          name="manufacturer"
          value={cpu.manufacturer}
          onChange={handleCpuChange}
          placeholder="Enter manufacturer"
        />
      </div>
      <div>
        <label>Cores: </label>
        <input
          type="number"
          name="cores"
          value={cpu.cores}
          onChange={handleCpuChange}
          min="1"
          max="128"
          placeholder="Enter number of cores"
          required
        />
      </div>
      <div>
        <label>Clock Speed (GHz): </label>
        <input
          type="number"
          name="clockSpeed"
          value={cpu.clockSpeed}
          onChange={handleCpuChange}
          min="0.1"
          max="10"
          step="0.1"
          placeholder="Enter clock speed in GHz"
          required
        />
      </div>
      <div>
        <label>Turbo Speed (GHz): </label>
        <input
          type="number"
          name="turboSpeed"
          value={cpu.turboSpeed}
          onChange={handleCpuChange}
          min="0.1"
          max="10"
          step="0.1"
          placeholder="Enter turbo speed in GHz"
          required
        />
      </div>
      <button type="submit" style={{marginBottom: "20px"}}>Submit CPU Data</button>
    </form>
  </div>
);

export default CpuForm;

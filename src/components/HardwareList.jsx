import React from 'react';
import './styles/HardwareList.css';

const HardwareList = ({ items, filterValue, setFilterValue, handleDelete, type, onItemClick }) => (
  <div>
    <h2>{type} List</h2>
    <input
      type="text"
      placeholder={`Filter by ${type} model...`}
      value={filterValue}
      onChange={(e) => setFilterValue(e.target.value)}
      style={{ marginBottom: '10px' }}
    />
    <ul className="hardware-list">
      {items
        .filter(item => item.model.toLowerCase().includes(filterValue.toLowerCase()))
        .map(item => (
          <li key={item.id}>
            Model:
            <span className="clickable" onClick={() => onItemClick(item)}>
               {item.model}
            </span>
            <button
              onClick={(event) => {
                event.stopPropagation();
                handleDelete(item.id);
              }}
              style={{ marginLeft: '10px', color: 'red' }}
            >
              ✖
            </button>
          </li>
        ))}
    </ul>
  </div>
);

export default HardwareList;
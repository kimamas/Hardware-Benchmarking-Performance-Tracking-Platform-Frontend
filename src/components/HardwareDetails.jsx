import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import './styles/HardwareDetails.css';

Modal.setAppElement('#root');

const HardwareDetails = ({ isOpen, item, onClose, onUpdate}) => {
  if (!item) return null;

  const [isEditing, setIsEditing] = useState(false);  // Track whether we are editing
  const [formData, setFormData] = useState(item);  // Track the updated data

  useEffect(() => {
    setFormData(item);
  }, [item]);

  const unitMapping = {
    memory: 'GB',
    coreSpeed: 'GHz',
    speed: 'MHz',
    memorySpeed: `MHz`
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value, 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
    const hardwareType = item.cores ? 'CPU' : item.type ? 'RAM' : 'GPU';
    onUpdate(formData,hardwareType);
    setIsEditing(false);
    }


  };

    const renderDetails = () => {
      return Object.entries(item).map(([key, value]) => {
        if (!value || key === 'id') return null;
      
        const formattedKey = key.charAt(0).toUpperCase() + key.slice(1).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
        const unit = unitMapping[key] ? ` ${unitMapping[key]}` : ``;

        return (
          <div key={key}>
            {isEditing ? (
              <input
                type="text"
                name={key}
                value={formData[key]}
                onChange={handleInputChange}
                placeholder={`Enter ${formattedKey}`}
              />
            ) : (
              <p>
                {formattedKey}: {value}
                {unit}
              </p>
            )}
          </div>
        );
      });
    };

  return (
   <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Hardware Details"
      className="modal-content"
      overlayClassName="modal-overlay"
    >
<div>
        <h2>{isEditing ? 'Edit Hardware Details' : 'Hardware Details'}</h2>
        <form onSubmit={handleSubmit}>
          {renderDetails()}
          <div>
            {isEditing ? (
              <button type="submit">Save Changes</button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIsEditing(true);
                }}
              >
                Update
              </button>
            )}
            <button type="button" className="close-button" onClick={onClose}>
              Close
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default HardwareDetails;
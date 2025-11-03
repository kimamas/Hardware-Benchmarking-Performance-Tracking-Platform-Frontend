// src/components/forms/InputField.jsx
import React from "react";

const InputField = ({ label, type, name, value, onChange, placeholder }) => (
  <div className="form-group">
    {label && <label htmlFor={name}>{label}</label>}
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="form-control"
      required
    />
  </div>
);

export default InputField;
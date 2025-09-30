import React, { useState, useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import '../Styles/VehicleManagement.css';

export default function VehicleManagement() {
  const { vehicles, setVehicles, currentUser, users, isAdmin } = useContext(AppContext);
  const [form, setForm] = useState({
    Make: "", Model: "", Year: "", RegistrationNumber: ""
  });
  const [editMode, setEditMode] = useState(false);
  const [editVehicleID, setEditVehicleID] = useState(null);

  function handleInput(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function isValidYear(year) {
    const currentYear = new Date().getFullYear();
    return /^\d{4}$/.test(year) && year >= 1980 && year <= currentYear;
  }

  function isValidText(text) {
    return /^[A-Za-z0-9\s-]+$/.test(text);
  }

  function validateForm() {
    if (!form.Make || !form.Model || !form.Year || !form.RegistrationNumber) {
      alert("All fields are required.");
      return false;
    }

    if (!isValidText(form.Make) || !isValidText(form.Model) || !isValidText(form.RegistrationNumber)) {
      alert("Make, Model, and Registration Number must contain only letters, numbers, spaces or hyphens.");
      return false;
    }

    if (!isValidYear(form.Year)) {
      alert("Year must be a valid 4-digit number between 1980 and the current year.");
      return false;
    }

    return true;
  }

  function addVehicle() {
    if (!validateForm()) return;

    const newVehicle = {
      VehicleID: Date.now(), // More reliable than length+1
      UserID: currentUser.UserID,
      Make: form.Make,
      Model: form.Model,
      Year: form.Year,
      RegistrationNumber: form.RegistrationNumber
    };

    setVehicles([...vehicles, newVehicle]);
    alert("Vehicle added!");
    setForm({ Make: "", Model: "", Year: "", RegistrationNumber: "" });
  }

  function editVehicle(vehicle) {
    setForm({
      Make: vehicle.Make,
      Model: vehicle.Model,
      Year: vehicle.Year,
      RegistrationNumber: vehicle.RegistrationNumber
    });
    setEditMode(true);
    setEditVehicleID(vehicle.VehicleID);
  }

  function saveVehicleChanges() {
    if (!validateForm()) return;

    const updatedVehicles = vehicles.map(v =>
      v.VehicleID === editVehicleID
        ? { ...v, ...form }
        : v
    );
    setVehicles(updatedVehicles);
    alert("Vehicle updated!");
    setForm({ Make: "", Model: "", Year: "", RegistrationNumber: "" });
    setEditMode(false);
    setEditVehicleID(null);
  }

  function deleteVehicle(vehicleID) {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      const updatedList = vehicles.filter(v => v.VehicleID !== vehicleID);
      setVehicles(updatedList);
      alert("Vehicle deleted.");
    }
  }

  const visibleVehicles = isAdmin
    ? vehicles
    : vehicles.filter(v => v.UserID === currentUser?.UserID);

  return (
    <div className="vehicle-management">
      <h3>Vehicle Management {isAdmin && "(Admin View)"}</h3>

      {!isAdmin && (
        <div className="vehicle-form">
          <h4>{editMode ? "Edit Vehicle" : "Add Vehicle"}</h4>
          <input type="text" name="Make" placeholder="Make" value={form.Make} onChange={handleInput} />
          <input type="text" name="Model" placeholder="Model" value={form.Model} onChange={handleInput} />
          <input type="number" name="Year" placeholder="Year" value={form.Year} onChange={handleInput} />
          <input type="text" name="RegistrationNumber" placeholder="Registration Number" value={form.RegistrationNumber} onChange={handleInput} />
          {editMode ? (
            <button onClick={saveVehicleChanges}>Save Changes</button>
          ) : (
            <button onClick={addVehicle}>Add Vehicle</button>
          )}
        </div>
      )}

      <h4>{isAdmin ? "All Vehicles" : "Your Vehicles"}</h4>
      <ul className="vehicle-list">
        {visibleVehicles.map(v => {
          const owner = users.find(u => u.UserID === v.UserID);
          return (
            <li key={v.VehicleID}>
              <span>
                {v.Make} {v.Model} ({v.Year}) - {v.RegistrationNumber}
                {isAdmin && owner && <> | Owner: {owner.Email}</>}
              </span>
              {!isAdmin && (
                <>
                  <button onClick={() => editVehicle(v)}>Edit</button>
                  <button onClick={() => deleteVehicle(v.VehicleID)}>Delete</button>
                </>
              )}
            </li>
          );
        })}
        {visibleVehicles.length === 0 && <li className="no-vehicles">No vehicles found</li>}
      </ul>
    </div>
  );
}
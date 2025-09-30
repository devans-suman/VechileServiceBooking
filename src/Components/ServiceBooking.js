import React, { useState, useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import '../Styles/ServiceBooking.css';
 
export default function ServiceBooking() {
  const {
    bookings, setBookings,
    vehicles, serviceCenters, serviceTypes,
    currentUser
  } = useContext(AppContext);
 
  const [form, setForm] = useState({
    VehicleID: '',
    ServiceCenterID: '',
    ServiceTypeID: '',
    Date: '',
    TimeSlot: '',
    BookingID: null
  });
 
  // ✅ Fix: Convert ServiceTypeID to number
  function handleInput(e) {
    const { name, value } = e.target;
    const parsedValue = name === "ServiceTypeID" ? parseInt(value) : value;
    setForm({ ...form, [name]: parsedValue });
  }
 
  function bookService() {
    if (!form.VehicleID || !form.ServiceCenterID || !form.ServiceTypeID || !form.Date || !form.TimeSlot) {
      alert("All fields are required.");
      return;
    }
 
    if (form.BookingID) {
      const updatedBookings = bookings.map(b =>
        b.BookingID === form.BookingID ? { ...b, ...form, Status: "Pending" } : b
      );
      setBookings(updatedBookings);
      alert("Booking updated!");
    } else {
      const nextBookingID = bookings.length > 0
        ? Math.max(...bookings.map(b => b.BookingID)) + 1
        : 1;
 
      const newBooking = {
        BookingID: nextBookingID,
        UserID: currentUser.UserID,
        ...form,
        Status: "Pending"
      };
 
      setBookings([...bookings, newBooking]);
      alert("Service booked!");
    }
 
    // Reset form
    setForm({
      VehicleID: '',
      ServiceCenterID: '',
      ServiceTypeID: '',
      Date: '',
      TimeSlot: '',
      BookingID: null
    });
  }
 
  return (
    <div className="service-booking">
      <h3>{form.BookingID ? "Edit Booking" : "Book a Service"}</h3>
 
      <div className="service-form">
        <select name="VehicleID" value={form.VehicleID} onChange={handleInput}>
          <option value="">Select Vehicle</option>
          {vehicles.filter(v => v.UserID === currentUser.UserID).map(v => (
            <option key={v.VehicleID} value={v.VehicleID}>
              {v.Make} {v.Model}
            </option>
          ))}
        </select>
 
        <select name="ServiceCenterID" value={form.ServiceCenterID} onChange={handleInput}>
          <option value="">Select Service Center</option>
          {serviceCenters.map(sc => (
            <option key={sc.ServiceCenterID} value={sc.ServiceCenterID}>
              {sc.Name}
            </option>
          ))}
        </select>
 
        <select name="ServiceTypeID" value={form.ServiceTypeID} onChange={handleInput}>
          <option value="">Select Service Type</option>
          {serviceTypes.map(st => (
            <option key={st.ServiceTypeID} value={st.ServiceTypeID}>
              {st.Description} – ₹{st.Price}
            </option>
          ))}
        </select>
 
        <input
          type="date"
          name="Date"
          value={form.Date}
          onChange={handleInput}
        />
 
        <input
          type="text"
          name="TimeSlot"
          placeholder="e.g. 10:00 AM"
          value={form.TimeSlot}
          onChange={handleInput}
        />
 
        <button onClick={bookService}>
          {form.BookingID ? "Update Booking" : "Book Service"}
        </button>
      </div>
    </div>
  );
}

import React, { useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import '../Styles/InvoiceBilling.css'; // Make sure this path matches your project structure
 
export default function InvoiceBilling() {
  const {
    bookings,
    serviceTypes,
    invoices, setInvoices,
    currentUser
  } = useContext(AppContext);
 
  function generateInvoice(booking) {
    const serviceType = serviceTypes.find(st => st.ServiceTypeID === booking.ServiceTypeID);
    const newInvoice = {
      InvoiceID: invoices.length + 1,
      BookingID: booking.BookingID,
      ServiceTypeID: booking.ServiceTypeID,
      TotalAmount: serviceType?.Price || 0,
      PaymentStatus: "Unpaid"
    };
    setInvoices([...invoices, newInvoice]);
    alert("Invoice generated!");
  }
 
  const userBookings = bookings.filter(b => b.UserID === currentUser?.UserID);
 
  return (
    <div className="invoice-billing">
      <h3>Invoice & Billing</h3>
      <ul className="invoice-list">
        {userBookings.map(b => {
          const invoice = invoices.find(i => i.BookingID === b.BookingID);
          return (
            <li key={b.BookingID}>
              <strong>Booking #{b.BookingID}</strong> – Status: {b.Status}
              {invoice ? (
                <p>Invoice: ₹{invoice.TotalAmount} – {invoice.PaymentStatus}</p>
              ) : (
                <button onClick={() => generateInvoice(b)}>Generate Invoice</button>
              )}
            </li>
          );
        })}
        {userBookings.length === 0 && <li>No bookings found.</li>}
      </ul>
    </div>
  );
}
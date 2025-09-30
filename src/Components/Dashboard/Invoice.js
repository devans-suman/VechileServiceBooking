// // import React, { useContext, useState } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/DashboardComponents.css';

// // function Invoice() {
// //   const { userData } = useContext(AppContext);
// //   const [status, setStatus] = useState('Pending');

// //   const handleStatusChange = (e) => {
// //     const newStatus = e.target.value;
// //     setStatus(newStatus);
// //     alert(`Invoice status updated to: ${newStatus}`);
// //   };

// //   const latestBooking = userData.bookings?.[userData.bookings.length - 1];

// //   return (
// //     <div className="dashboard-section">
// //       <h3>Invoice Billing</h3>

// //       {latestBooking ? (
// //         <div>
// //           <p><strong>Invoice No:</strong> INV-{userData.email?.slice(0, 5)}-{userData.bookings.length}</p>
// //           <p><strong>Customer:</strong> {userData.name}</p>
// //           <p><strong>Email:</strong> {userData.email}</p>
// //           <p><strong>Service Type:</strong> {latestBooking.service}</p>
// //           <p><strong>Vehicle:</strong> {latestBooking.vehicle}</p>
// //           <p><strong>Date:</strong> {latestBooking.date}</p>
// //           <p><strong>Time:</strong> {latestBooking.time}</p>
// //           <p><strong>Pickup:</strong> {latestBooking.pickup}</p>
// //           <p><strong>Drop:</strong> {latestBooking.drop}</p>

// //           <div style={{ marginTop: '20px' }}>
// //             <label><strong>Status:</strong></label>
// //             <select
// //               value={status}
// //               onChange={handleStatusChange}
// //               className="admin-login-input"
// //               style={{ maxWidth: '200px' }}
// //             >
// //               <option value="Paid">Paid</option>
// //               <option value="Pending">Pending</option>
// //               <option value="Unpaid">Unpaid</option>
// //             </select>
// //           </div>

// //           <div style={{ marginTop: '30px' }}>
// //             <h4>Amount Summary</h4>
// //             <p><strong>Labor Charges:</strong> ₹500</p>
// //             <p><strong>Parts:</strong> ₹300</p>
// //             <p><strong>GST (18%):</strong> ₹144</p>
// //             <p><strong>Total:</strong> ₹944</p>
// //           </div>
// //         </div>
// //       ) : (
// //         <p>No recent bookings found to generate invoice.</p>
// //       )}
// //     </div>
// //   );
// // }

// // export default Invoice;


// import React, { useContext, useState } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/DashboardComponents.css';

// function Invoice() {
//   const { userData } = useContext(AppContext);
//   const [activeInvoice, setActiveInvoice] = useState(null);

//   return (
//     <div className="dashboard-section">
//       <h3>Invoice Billing</h3>

//       <div className="invoice-tabs">
//         {userData.invoices?.map((inv, i) => (
//           <button key={i} onClick={() => setActiveInvoice(i)}>
//             {inv.id}
//           </button>
//         ))}
//       </div>

//       {activeInvoice !== null && (
//         <div className="invoice-details">
//           <h4>{userData.invoices[activeInvoice].id}</h4>
//           <p><strong>Vehicle:</strong> {userData.invoices[activeInvoice].booking.vehicle}</p>
//           <p><strong>Service:</strong> {userData.invoices[activeInvoice].booking.service}</p>
//           <p><strong>Date:</strong> {userData.invoices[activeInvoice].booking.date}</p>
//           <p><strong>Time:</strong> {userData.invoices[activeInvoice].booking.time}</p>
//           <p><strong>Pickup:</strong> {userData.invoices[activeInvoice].booking.pickup}</p>
//           <p><strong>Drop:</strong> {userData.invoices[activeInvoice].booking.drop}</p>
//           <p><strong>Amount:</strong> ₹{userData.invoices[activeInvoice].amount}</p>
//           <p><strong>Status:</strong> {userData.invoices[activeInvoice].status}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Invoice;

// // import React, { useContext, useState } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/DashboardComponents.css';

// // function Invoice() {
// //   const { userData } = useContext(AppContext);
// //   const [activeInvoice, setActiveInvoice] = useState(null);

// //   return (
// //     <div className="dashboard-section">
// //       <h3>Invoice Billing</h3>

// //       <div className="invoice-tabs">
// //         {userData.invoices?.map((inv, i) => (
// //           <button key={i} onClick={() => setActiveInvoice(i)}>
// //             {inv.id}
// //           </button>
// //         ))}
// //       </div>

// //       {activeInvoice !== null && (
// //         <div className="invoice-details">
// //           <h4>{userData.invoices[activeInvoice].id}</h4>
// //           <p><strong>Vehicle:</strong> {userData.invoices[activeInvoice].booking.vehicle}</p>
// //           <p><strong>Service:</strong> {userData.invoices[activeInvoice].booking.service}</p>
// //           <p><strong>Date:</strong> {userData.invoices[activeInvoice].booking.date}</p>
// //           <p><strong>Time:</strong> {userData.invoices[activeInvoice].booking.time}</p>
// //           <p><strong>Pickup:</strong> {userData.invoices[activeInvoice].booking.pickup}</p>
// //           <p><strong>Drop:</strong> {userData.invoices[activeInvoice].booking.drop}</p>
// //           <p><strong>Amount:</strong> ₹{userData.invoices[activeInvoice].amount}</p>
// //           <p><strong>Status:</strong> {userData.invoices[activeInvoice].status}</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Invoice;

//14 sept main


import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/DashboardComponents.css';

function Invoice() {
  const { userData } = useContext(AppContext);
  const [status, setStatus] = useState('Pending');

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    alert(`Invoice status updated to: ${newStatus}`);
  };

  const latestBooking = userData.bookings?.[userData.bookings.length - 1];

  return (
    <div className="dashboard-section">
      <h3>Invoice Billing</h3>

      {latestBooking ? (
        <div>
          <p><strong>Invoice No:</strong> INV-{userData.email?.slice(0, 5)}-{userData.bookings.length}</p>
          <p><strong>Customer:</strong> {userData.name}</p>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Service Type:</strong> {latestBooking.service}</p>
          <p><strong>Vehicle:</strong> {latestBooking.vehicle}</p>
          <p><strong>Date:</strong> {latestBooking.date}</p>
          <p><strong>Time:</strong> {latestBooking.time}</p>
          <p><strong>Pickup:</strong> {latestBooking.pickup}</p>
          <p><strong>Drop:</strong> {latestBooking.drop}</p>

          <div style={{ marginTop: '20px' }}>
            <label><strong>Status:</strong></label>
            <select
              value={status}
              onChange={handleStatusChange}
              className="admin-login-input"
              style={{ maxWidth: '200px' }}
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h4>Amount Summary</h4>
            <p><strong>Labor Charges:</strong> ₹500</p>
            <p><strong>Parts:</strong> ₹300</p>
            <p><strong>GST (18%):</strong> ₹144</p>
            <p><strong>Total:</strong> ₹944</p>
          </div>
        </div>
      ) : (
        <p>No recent bookings found to generate invoice.</p>
      )}
    </div>
  );
}

export default Invoice;

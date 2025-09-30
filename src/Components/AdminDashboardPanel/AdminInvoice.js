// // // import React, { useContext, useState } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function AdminInvoice() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [selectedInvoice, setSelectedInvoice] = useState(null);

// // //   const handleStatusUpdate = (index, newStatus) => {
// // //     const updatedInvoices = [...userData.invoices];
// // //     updatedInvoices[index].status = newStatus;
// // //     const updatedUser = { ...userData, invoices: updatedInvoices };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert(`Invoice ${updatedInvoices[index].id} marked as ${newStatus}`);
// // //   };

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Admin Invoice Panel</h3>
// // //       {userData.invoices?.length > 0 ? (
// // //         userData.invoices.map((invoice, index) => (
// // //           <div key={index} className="invoice-card">
// // //             <p><strong>ID:</strong> {invoice.id}</p>
// // //             <p><strong>Customer:</strong> {userData.name}</p>
// // //             <p><strong>Service:</strong> {invoice.booking.service}</p>
// // //             <p><strong>Amount:</strong> ₹{invoice.amount}</p>
// // //             <p><strong>Status:</strong> {invoice.status}</p>
// // //             <select
// // //               value={invoice.status}
// // //               onChange={(e) => handleStatusUpdate(index, e.target.value)}
// // //             >
// // //               <option value="Paid">Paid</option>
// // //               <option value="Pending">Pending</option>
// // //               <option value="Unpaid">Unpaid</option>
// // //             </select>
// // //           </div>
// // //         ))
// // //       ) : (
// // //         <p>No invoices available.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default AdminInvoice;


// // import React, { useContext, useState } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/DashboardComponents.css';

// // function AdminInvoicePanel() {
// //   const { userData, setUserData } = useContext(AppContext);

// //   const handleStatusUpdate = (index, newStatus) => {
// //     const updatedInvoices = [...userData.invoices];
// //     updatedInvoices[index].status = newStatus;
// //     const updatedUser = { ...userData, invoices: updatedInvoices };
// //     setUserData(updatedUser);
// //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// //     alert(`Invoice ${updatedInvoices[index].id} marked as ${newStatus}`);
// //   };

// //   return (
// //     <div className="dashboard-section">
// //       <h3>Admin Invoice Panel</h3>
// //       {userData.invoices?.length > 0 ? (
// //         userData.invoices.map((invoice, index) => (
// //           <div key={index} className="invoice-card">
// //             <p><strong>ID:</strong> {invoice.id}</p>
// //             <p><strong>Customer:</strong> {userData.name}</p>
// //             <p><strong>Service:</strong> {invoice.booking.service}</p>
// //             <p><strong>Amount:</strong> ₹{invoice.amount}</p>
// //             <p><strong>Status:</strong> {invoice.status}</p>
// //             <select
// //               value={invoice.status}
// //               onChange={(e) => handleStatusUpdate(index, e.target.value)}
// //             >
// //               <option value="Paid">Paid</option>
// //               <option value="Pending">Pending</option>
// //               <option value="Unpaid">Unpaid</option>
// //             </select>
// //           </div>
// //         ))
// //       ) : (
// //         <p>No invoices available.</p>
// //       )}
// //     </div>
// //   );
// // }

// // export default AdminInvoicePanel;


// import React, { useContext } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/AdminDashboardPanel.css';

// function AdminInvoice() {
//   const { userData, setUserData } = useContext(AppContext);

//   const handleStatusUpdate = (index, newStatus) => {
//     const updatedInvoices = [...userData.invoices];
//     updatedInvoices[index].status = newStatus;
//     const updatedUser = { ...userData, invoices: updatedInvoices };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert(`Invoice ${updatedInvoices[index].id} marked as ${newStatus}`);
//   };

//   return (
//     <div>
//       <h4>Invoice Management</h4>
//       {userData.invoices?.length > 0 ? (
//         userData.invoices.map((invoice, index) => (
//           <div key={index}>
//             <p><strong>ID:</strong> {invoice.id}</p>
//             <p><strong>Service:</strong> {invoice.booking.service}</p>
//             <p><strong>Amount:</strong> ₹{invoice.amount}</p>
//             <p><strong>Status:</strong> {invoice.status}</p>
//             <select value={invoice.status} onChange={(e) => handleStatusUpdate(index, e.target.value)}>
//               <option value="Paid">Paid</option>
//               <option value="Pending">Pending</option>
//               <option value="Unpaid">Unpaid</option>
//             </select>
//           </div>
//         ))
//       ) : (
//         <p>No invoices available.</p>
//       )}
//     </div>
//   );
// }

// export default AdminInvoice;


//14sept main

import React, { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/AdminLogin.css';

function AdminInvoice() {
  const { userData, setUserData } = useContext(AppContext);

  const handleStatusUpdate = (index, newStatus) => {
    const updatedInvoices = [...userData.invoices];
    updatedInvoices[index].status = newStatus;
    const updatedUser = { ...userData, invoices: updatedInvoices };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert(`Invoice ${updatedInvoices[index].id} marked as ${newStatus}`);
  };

  return (
    <div className="admin-login-wrapper">
      <h3 className="admin-login-heading">Invoice Management</h3>
      {userData.invoices?.length > 0 ? (
        userData.invoices.map((invoice, index) => (
          <div key={index} className="admin-login-input">
            <p><strong>ID:</strong> {invoice.id}</p>
            <p><strong>Service:</strong> {invoice.booking.service}</p>
            <p><strong>Amount:</strong> ₹{invoice.amount}</p>
            <p><strong>Status:</strong> {invoice.status}</p>
            <select
              value={invoice.status}
              onChange={(e) => handleStatusUpdate(index, e.target.value)}
              className="admin-login-input"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>
        ))
      ) : (
        <p className="admin-login-link">No invoices available.</p>
      )}
    </div>
  );
}

export default AdminInvoice;

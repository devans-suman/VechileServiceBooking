//14 sept main

import React, { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/AdminDashboardPanel.css';

function AdminServiceTracker() {
  const { userData } = useContext(AppContext);

  return (
    <div>
      <h4>Service Tracker</h4>
      {userData.bookings?.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Approval</th>
            </tr>
          </thead>
          <tbody>
            {userData.bookings.map((booking, index) => (
              <tr key={index}>
                <td>{booking.vehicle}</td>
                <td>{booking.service}</td>
                <td>{booking.date}</td>
                <td>{booking.status || 'Pending'}</td>
                <td>{booking.approval || 'Pending'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No services to track.</p>
      )}
    </div>
  );
}

export default AdminServiceTracker;

//sample 1 

// import React, { useContext } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/AdminLogin.css';

// function AdminServiceTracker() {
//   const { userData } = useContext(AppContext);

//   return (
//     <div className="admin-login-wrapper">
//       <h3 className="admin-login-heading">Service Tracker</h3>
//       {userData.bookings?.length > 0 ? (
//         userData.bookings.map((booking, index) => (
//           <div key={index} className="admin-login-input">
//             <p><strong>Vehicle:</strong> {booking.vehicle}</p>
//             <p><strong>Service:</strong> {booking.service}</p>
//             <p><strong>Status:</strong> {booking.approval || 'Pending'}</p>
//           </div>
//         ))
//       ) : (
//         <p className="admin-login-link">No bookings available.</p>
//       )}
//     </div>
//   );
// }

// export default AdminServiceTracker;

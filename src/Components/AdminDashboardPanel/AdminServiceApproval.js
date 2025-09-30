// 14sept main

import React, { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/AdminDashboardPanel.css';

function AdminServiceApproval() {
  const { userData, setUserData } = useContext(AppContext);

  const handleDecision = (index, decision) => {
    const updatedBookings = [...userData.bookings];
    updatedBookings[index].approval = decision;
    const updatedUser = { ...userData, bookings: updatedBookings };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert(`Service ${decision} for booking #${index + 1}`);
  };

  return (
    <div>
      <h4>Service Approval</h4>
      {userData.bookings?.length > 0 ? (
        userData.bookings.map((booking, index) => (
          <div key={index}>
            <p><strong>Vehicle:</strong> {booking.vehicle}</p>
            <p><strong>Service:</strong> {booking.service}</p>
            <p><strong>Approval:</strong> {booking.approval || 'Pending'}</p>
            <button onClick={() => handleDecision(index, 'Accepted')}>Accept</button>
            <button onClick={() => handleDecision(index, 'Rejected')}>Reject</button>
          </div>
        ))
      ) : (
        <p>No service requests available.</p>
      )}
    </div>
  );
}

export default AdminServiceApproval;


//sample1

// import React, { useContext } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/AdminLogin.css';

// function AdminServiceApproval() {
//   const { userData, setUserData } = useContext(AppContext);

//   const handleDecision = (index, decision) => {
//     const updatedBookings = [...userData.bookings];
//     updatedBookings[index].approval = decision;
//     const updatedUser = { ...userData, bookings: updatedBookings };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert(`Service ${decision} for booking #${index + 1}`);
//   };

//   return (
//     <div className="admin-login-wrapper">
//       <h3 className="admin-login-heading">Service Approval</h3>
//       {userData.bookings?.length > 0 ? (
//         userData.bookings.map((booking, index) => (
//           <div key={index} className="admin-login-input">
//             <p><strong>Vehicle:</strong> {booking.vehicle}</p>
//             <p><strong>Service:</strong> {booking.service}</p>
//             <p><strong>Approval:</strong> {booking.approval || 'Pending'}</p>
//             <button onClick={() => handleDecision(index, 'Accepted')} className="admin-login-button">Accept</button>
//             <button onClick={() => handleDecision(index, 'Rejected')} className="admin-login-button">Reject</button>
//           </div>
//         ))
//       ) : (
//         <p className="admin-login-link">No service requests available.</p>
//       )}
//     </div>
//   );
// }

// export default AdminServiceApproval;

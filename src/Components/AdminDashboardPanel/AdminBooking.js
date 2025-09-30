// // // // import React, { useContext } from 'react';
// // // // import { AppContext } from '../../Context/AppContext';
// // // // import '../../Styles/DashboardComponents.css';

// // // // function AdminBooking() {
// // // //   const { userData, setUserData } = useContext(AppContext);

// // // //   const markAsDone = (index) => {
// // // //     const updatedBookings = [...userData.bookings];
// // // //     updatedBookings[index].status = 'Done';
// // // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // // //     setUserData(updatedUser);
// // // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // // //     alert(`Booking #${index + 1} marked as Done.`);
// // // //   };

// // // //   return (
// // // //     <div className="dashboard-section">
// // // //       <h3>Admin Booking Panel</h3>
// // // //       {userData.bookings?.length > 0 ? (
// // // //         <table className="booking-table">
// // // //           <thead>
// // // //             <tr>
// // // //               <th>Serial No</th>
// // // //               <th>Vehicle</th>
// // // //               <th>Service</th>
// // // //               <th>Date</th>
// // // //               <th>Status</th>
// // // //               <th>Mark as Done</th>
// // // //             </tr>
// // // //           </thead>
// // // //           <tbody>
// // // //             {userData.bookings.map((booking, index) => (
// // // //               <tr key={index}>
// // // //                 <td>{index + 1}</td>
// // // //                 <td>{booking.vehicle}</td>
// // // //                 <td>{booking.service}</td>
// // // //                 <td>{booking.date}</td>
// // // //                 <td>{booking.status || 'Pending'}</td>
// // // //                 <td>
// // // //                   {booking.status !== 'Done' && (
// // // //                     <button onClick={() => markAsDone(index)}>Done</button>
// // // //                   )}
// // // //                 </td>
// // // //               </tr>
// // // //             ))}
// // // //           </tbody>
// // // //         </table>
// // // //       ) : (
// // // //         <p>No bookings available.</p>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // export default AdminBooking;


// // // import React, { useContext } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function AdminBookingPanel() {
// // //   const { userData, setUserData } = useContext(AppContext);

// // //   const markAsDone = (index) => {
// // //     const updatedBookings = [...userData.bookings];
// // //     updatedBookings[index].status = 'Done';
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert(`Booking #${index + 1} marked as Done.`);
// // //   };

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Admin Booking Panel</h3>
// // //       {userData.bookings?.length > 0 ? (
// // //         <div className="booking-scroll-container">
// // //         <table className="booking-table">
// // //           <thead>
// // //             <tr>
// // //               <th>Serial No</th>
// // //               <th>Vehicle</th>
// // //               <th>Service</th>
// // //               <th>Date</th>
// // //               <th>Status</th>
// // //               <th>Mark as Done</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {userData.bookings.map((booking, index) => (
// // //               <tr key={index}>
// // //                 <td>{index + 1}</td>
// // //                 <td>{booking.vehicle}</td>
// // //                 <td>{booking.service}</td>
// // //                 <td>{booking.date}</td>
// // //                 <td>{booking.status || 'Pending'}</td>
// // //                 <td>
// // //                   {booking.status !== 'Done' && (
// // //                     <button onClick={() => markAsDone(index)}>Done</button>
// // //                   )}
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //         </div>
// // //       ) : (
// // //         <p>No bookings available.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default AdminBookingPanel;


// // import React, { useContext, useEffect } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/DashboardComponents.css';

// // function AdminBookingPanel() {
// //   const { userData, setUserData } = useContext(AppContext);

// //   // ✅ Automatically update booking status based on date
// //   // useEffect(() => {
// //   //   const today = new Date();

// //   //   const updatedBookings = userData.bookings.map((booking) => {
// //   //     const serviceDate = new Date(booking.date);

// //   //     if (booking.status === 'Done') return booking;

// //   //     if (serviceDate.toDateString() === today.toDateString()) {
// //   //       return { ...booking, status: 'In progress' };
// //   //     } else if (serviceDate < today) {
// //   //       return { ...booking, status: 'Done' };
// //   //     } else {
// //   //       return { ...booking, status: 'Yet to be started' };
// //   //     }
// //   //   });

// //   //   const updatedUser = { ...userData, bookings: updatedBookings };
// //   //   setUserData(updatedUser);
// //   //   localStorage.setItem('userData', JSON.stringify(updatedUser));
// //   // }, []);


// //   useEffect(() => {
// //   const today = new Date();

// //   const updatedBookings = userData.bookings.map((booking) => {
// //     const serviceDate = new Date(booking.date);

// //     if (booking.status === 'Done') return booking;

// //     if (serviceDate.toDateString() === today.toDateString()) {
// //       return { ...booking, status: 'In progress' };
// //     } else if (serviceDate < today) {
// //       return { ...booking, status: 'Overdue' };
// //     } else {
// //       return { ...booking, status: 'Yet to be started' };
// //     }
// //   });

// //   const updatedUser = { ...userData, bookings: updatedBookings };
// //   setUserData(updatedUser);
// //   localStorage.setItem('userData', JSON.stringify(updatedUser));
// // }, []);


// //   const markAsDone = (index) => {
// //     const updatedBookings = [...userData.bookings];
// //     updatedBookings[index].status = 'Done';
// //     const updatedUser = { ...userData, bookings: updatedBookings };
// //     setUserData(updatedUser);
// //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// //     alert(`Booking #${index + 1} marked as Done.`);
// //   };

// //   return (
// //     <div className="dashboard-section">
// //       <h3>Admin Booking Panel</h3>
// //       {userData.bookings?.length > 0 ? (
// //         <div className="booking-scroll-container">
// //           <table className="booking-table">
// //             <thead>
// //               <tr>
// //                 <th>Serial No</th>
// //                 <th>Vehicle</th>
// //                 <th>Service</th>
// //                 <th>Date</th>
// //                 <th>Status</th>
// //                 <th>Mark as Done</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {userData.bookings.map((booking, index) => (
// //                 <tr key={index}>
// //                   <td>{index + 1}</td>
// //                   <td>{booking.vehicle}</td>
// //                   <td>{booking.service}</td>
// //                   <td>{booking.date}</td>
// //                   <td>{booking.status || 'Pending'}</td>
// //                   <td>
// //                     {booking.status !== 'Done' && (
// //                       <button onClick={() => markAsDone(index)}>Done</button>
// //                     )}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       ) : (
// //         <p>No bookings available.</p>
// //       )}
// //     </div>
// //   );
// // }

// // export default AdminBookingPanel;



// // 14sept main code 


// import React, { useContext, useEffect } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/DashboardComponents.css';

// function AdminBooking() {
//   const { userData, setUserData } = useContext(AppContext);

//   // Automatically update booking status based on date
//   useEffect(() => {
//     const today = new Date();

//     const updatedBookings = userData.bookings.map((booking) => {
//       const serviceDate = new Date(booking.date);

//       if (booking.status === 'Done') return booking;

//       if (serviceDate.toDateString() === today.toDateString()) {
//         return { ...booking, status: 'In progress' };
//       } else if (serviceDate < today) {
//         return { ...booking, status: 'Overdue' };
//       } else {
//         return { ...booking, status: 'Yet to be started' };
//       }
//     });

//     const updatedUser = { ...userData, bookings: updatedBookings };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//   }, []);

//   // Helper to calculate invoice amount based on service
//   const calculateAmount = (service) => {
//     const serviceRates = {
//       'Oil Change': 500,
//       'Car Wash': 300,
//       'Engine Repair': 1500,
//       'Tire Replacement': 800,
//       'Battery Check': 400
//     };
//     return serviceRates[service] || 0;
//   };

//   const markAsDone = (index) => {
//     const updatedBookings = [...userData.bookings];
//     updatedBookings[index].status = 'Done';

//     const newInvoice = {
//       id: `INV-${Date.now()}`,
//       booking: updatedBookings[index],
//       amount: calculateAmount(updatedBookings[index].service),
//       status: 'Unpaid'
//     };

//     const updatedUser = {
//       ...userData,
//       bookings: updatedBookings,
//       invoices: [...(userData.invoices || []), newInvoice]
//     };

//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert(`Booking #${index + 1} marked as Done. Invoice created.`);
//   };

//   return (
//     <div className="admin-booking-fullscreen">
//       <h3>Admin Booking Panel</h3>
//       {userData.bookings?.length > 0 ? (
//         <div className="booking-scroll-container">
//           <table className="booking-table">
//             <thead>
//               <tr>
//                 <th>Serial No</th>
//                 <th>Vehicle</th>
//                 <th>Service</th>
//                 <th>Date</th>
//                 <th>Status</th>
//                 <th>Mark as Done</th>
//               </tr>
//             </thead>
//             <tbody>
//               {userData.bookings.map((booking, index) => (
//                 <tr key={index}>
//                   <td>{index + 1}</td>
//                   <td>{booking.vehicle}</td>
//                   <td>{booking.service}</td>
//                   <td>{booking.date}</td>
//                   <td>{booking.status || 'Pending'}</td>
//                   <td>
//                     {booking.status !== 'Done' && (
//                       <button onClick={() => markAsDone(index)}>Done</button>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <p>No bookings available.</p>
//       )}
//     </div>
//   );
// }

// export default AdminBooking;

//14sept sample 2


import React, { useContext, useEffect } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/DashboardComponents.css';

function AdminBookingPanel() {
  const { userData, setUserData } = useContext(AppContext);

  // Automatically update booking status based on date
  useEffect(() => {
    const today = new Date();

    const updatedBookings = userData.bookings.map((booking) => {
      const serviceDate = new Date(booking.date);

      if (booking.status === 'Done') return booking;

      if (serviceDate.toDateString() === today.toDateString()) {
        return { ...booking, status: 'In progress' };
      } else if (serviceDate < today) {
        return { ...booking, status: 'Overdue' };
      } else {
        return { ...booking, status: 'Yet to be started' };
      }
    });

    const updatedUser = { ...userData, bookings: updatedBookings };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
  }, [userData, setUserData]); // ✅ ESLint-compliant dependency array

  // Helper to calculate invoice amount based on service
  const calculateAmount = (service) => {
    const serviceRates = {
      'Oil Change': 500,
      'Car Wash': 300,
      'Engine Repair': 1500,
      'Tire Replacement': 800,
      'Battery Check': 400
    };
    return serviceRates[service] || 0;
  };

  const markAsDone = (index) => {
    const updatedBookings = [...userData.bookings];
    updatedBookings[index].status = 'Done';

    const newInvoice = {
      id: `INV-${Date.now()}`,
      booking: updatedBookings[index],
      amount: calculateAmount(updatedBookings[index].service),
      status: 'Unpaid'
    };

    const updatedUser = {
      ...userData,
      bookings: updatedBookings,
      invoices: [...(userData.invoices || []), newInvoice]
    };

    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert(`Booking #${index + 1} marked as Done. Invoice created.`);
  };

  return (
    <div className="admin-booking-fullscreen">
      <h3>Admin Booking Panel</h3>
      {userData.bookings?.length > 0 ? (
        <div className="booking-scroll-container">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Serial No</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Date</th>
                <th>Status</th>
                <th>Mark as Done</th>
              </tr>
            </thead>
            <tbody>
              {userData.bookings.map((booking, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{booking.vehicle}</td>
                  <td>{booking.service}</td>
                  <td>{booking.date}</td>
                  <td>{booking.status || 'Pending'}</td>
                  <td>
                    {booking.status !== 'Done' && (
                      <button onClick={() => markAsDone(index)}>Done</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No bookings available.</p>
      )}
    </div>
  );
}

export default AdminBookingPanel;

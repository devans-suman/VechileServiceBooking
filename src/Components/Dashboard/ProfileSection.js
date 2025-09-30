// // //today1st


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData); // Pre-fill form with registered data
// // //   }, [userData]);

// // //   function handleChange(e) {
// // //     const { name, value } = e.target;
// // //     setForm(prev => ({ ...prev, [name]: value }));
// // //   }

// // //   function handleUpdate(e) {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     alert('Profile updated successfully!');
// // //   }

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate}>
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Booking History</h4>
// // //         {userData.bookings && userData.bookings.length > 0 ? (
// // //           userData.bookings.map((booking, index) => (
// // //             <div key={index}>
// // //               <p>Vehicle: {booking.vehicle}</p>
// // //               <p>Service: {booking.service}</p>
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;

// // // 13sept 1st code running


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData);
// // //   }, [userData]);

// // //   function handleChange(e) {
// // //     const { name, value } = e.target;
// // //     setForm((prev) => ({ ...prev, [name]: value }));
// // //   }

// // //   function handleUpdate(e) {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     alert('Profile updated successfully!');
// // //   }

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate}>
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Booking History</h4>
// // //         {userData.bookings.length > 0 ? (
// // //           userData.bookings.map((booking, index) => (
// // //             <div key={index}>
// // //               <p>Vehicle: {booking.vehicle}</p>
// // //               <p>Service: {booking.service}</p>
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;

// // //sample2 13sept 

// // //worked but tried next and main 


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData);
// // //   }, [userData]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setForm((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleUpdate = (e) => {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     alert('Profile updated successfully!');
// // //   };

// // //   const handleReschedule = (index) => {
// // //     alert(`Reschedule request for booking #${index + 1}`);
// // //   };

// // //   const handleCancel = (index) => {
// // //     alert(`Cancel request for booking #${index + 1}`);
// // //   };

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate}>
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Service Booking History</h4>
// // //         {userData.bookings?.length > 0 ? (
// // //           <table>
// // //             <thead>
// // //               <tr>
// // //                 <th>Serial No</th>
// // //                 <th>Service Type</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {userData.bookings.map((booking, index) => (
// // //                 <tr key={index}>
// // //                   <td>{index + 1}</td>
// // //                   <td>{booking.service}</td>
// // //                   <td>
// // //                     <button onClick={() => handleReschedule(index)}>Reschedule</button>
// // //                     <button onClick={() => handleCancel(index)}>Cancel</button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;

// // //........updated


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData);
// // //   }, [userData]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setForm((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleUpdate = (e) => {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     localStorage.setItem('userData', JSON.stringify(form));
// // //     alert('Profile updated successfully!');
// // //   };

// // //   const handleReschedule = (index) => {
// // //     const updatedBookings = [...userData.bookings];
// // //     const booking = updatedBookings[index];
// // //     booking.date = prompt('New Date:', booking.date);
// // //     booking.time = prompt('New Time:', booking.time);
// // //     booking.pickup = prompt('New Pickup:', booking.pickup);
// // //     booking.drop = prompt('New Drop:', booking.drop);
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Booking updated!');
// // //   };

// // //   const handleCancel = (index) => {
// // //     const updatedBookings = userData.bookings.filter((_, i) => i !== index);
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Booking cancelled.');
// // //   };

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate}>
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Service Booking History</h4>
// // //         {userData.bookings?.length > 0 ? (
// // //           <table>
// // //             <thead>
// // //               <tr>
// // //                 <th>Serial No</th>
// // //                 <th>Vehicle</th>
// // //                 <th>Service</th>
// // //                 <th>Date</th>
// // //                 <th>Time</th>
// // //                 <th>Pickup</th>
// // //                 <th>Drop</th>
// // //                 <th>Invoice Status</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {userData.bookings.map((booking, index) => (
// // //                 <tr key={index}>
// // //                   <td>{index + 1}</td>
// // //                   <td>{booking.vehicle}</td>
// // //                   <td>{booking.service}</td>
// // //                   <td>{booking.date}</td>
// // //                   <td>{booking.time}</td>
// // //                   <td>{booking.pickup}</td>
// // //                   <td>{booking.drop}</td>
// // //                   <td>{getInvoiceStatus(booking)}</td>
// // //                   <td>
// // //                     <button onClick={() => handleReschedule(index)}>Reschedule</button>
// // //                     <button onClick={() => handleCancel(index)}>Cancel</button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;

// // //correct but made changes not next one then this one


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData);
// // //   }, [userData]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setForm((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleUpdate = (e) => {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     localStorage.setItem('userData', JSON.stringify(form));
// // //     alert('Profile updated successfully!');
// // //   };

// // //   const handleReschedule = (index) => {
// // //     const updatedBookings = [...userData.bookings];
// // //     const booking = updatedBookings[index];
// // //     booking.date = prompt('New Date:', booking.date);
// // //     booking.time = prompt('New Time:', booking.time);
// // //     booking.pickup = prompt('New Pickup:', booking.pickup);
// // //     booking.drop = prompt('New Drop:', booking.drop);
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Booking updated!');
// // //   };

// // //   const handleCancel = (index) => {
// // //     const updatedBookings = userData.bookings.filter((_, i) => i !== index);
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Booking cancelled.');
// // //   };

// // //   const getInvoiceStatus = (booking) => {
// // //     const invoice = userData.invoices?.find((inv) => inv.booking.date === booking.date && inv.booking.time === booking.time);
// // //     return invoice ? invoice.status : 'Not Generated';
// // //   };

// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate}>
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Service Booking History</h4>
// // //         {userData.bookings?.length > 0 ? (
// // //           <table>
// // //             <thead>
// // //               <tr>
// // //                 <th>Serial No</th>
// // //                 <th>Vehicle</th>
// // //                 <th>Service</th>
// // //                 <th>Date</th>
// // //                 <th>Time</th>
// // //                 <th>Pickup</th>
// // //                 <th>Drop</th>
// // //                 <th>Invoice Status</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {userData.bookings.map((booking, index) => (
// // //                 <tr key={index}>
// // //                   <td>{index + 1}</td>
// // //                   <td>{booking.vehicle}</td>
// // //                   <td>{booking.service}</td>
// // //                   <td>{booking.date}</td>
// // //                   <td>{booking.time}</td>
// // //                   <td>{booking.pickup}</td>
// // //                   <td>{booking.drop}</td>
// // //                   <td>{getInvoiceStatus(booking)}</td>
// // //                   <td>
// // //                     <button onClick={() => handleReschedule(index)}>Reschedule</button>
// // //                     <button onClick={() => handleCancel(index)}>Cancel</button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;


// // // import React, { useContext, useState, useEffect } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function ProfileSection() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [form, setForm] = useState(userData);

// // //   useEffect(() => {
// // //     setForm(userData);
// // //   }, [userData]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setForm((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleUpdate = (e) => {
// // //     e.preventDefault();
// // //     setUserData(form);
// // //     localStorage.setItem('userData', JSON.stringify(form));
// // //     alert('Profile updated successfully!');
// // //   };

// // //   // const handleReschedule = (index) => {
// // //   //   const updatedBookings = [...userData.bookings];
// // //   //   const booking = updatedBookings[index];

// // //   //   const newDate = prompt('New Date:', booking.date);
// // //   //   const newTime = prompt('New Time:', booking.time);
// // //   //   const newPickup = prompt('New Pickup:', booking.pickup);
// // //   //   const newDrop = prompt('New Drop:', booking.drop);

// // //   //   if (newDate && newTime && newPickup && newDrop) {
// // //   //     booking.date = newDate;
// // //   //     booking.time = newTime;
// // //   //     booking.pickup = newPickup;
// // //   //     booking.drop = newDrop;

// // //   //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //   //     setUserData(updatedUser);
// // //   //     localStorage.setItem('userData', JSON.stringify(updatedUser));

// // //   //     alert(`Booking updated:\nDate: ${newDate}\nTime: ${newTime}\nPickup: ${newPickup}\nDrop: ${newDrop}`);
// // //   //   }
// // //   // };

// // //   const handleReschedule = (index) => {
// // //   const updatedBookings = [...userData.bookings];
// // //   const booking = updatedBookings[index];

// // //   const newDate = prompt('New Date:', booking.date);
// // //   const newTime = prompt('New Time:', booking.time);
// // //   const newPickup = prompt('New Pickup:', booking.pickup);
// // //   const newDrop = prompt('New Drop:', booking.drop);

// // //   if (newDate && newTime && newPickup && newDrop) {
// // //     booking.date = newDate;
// // //     booking.time = newTime;
// // //     booking.pickup = newPickup;
// // //     booking.drop = newDrop;

// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));

// // //     alert(
// // //       `Booking Rescheduled Successfully:\n\n` +
// // //       `Vehicle: ${booking.vehicle}\n` +
// // //       `Service: ${booking.service}\n` +
// // //       `Date: ${newDate}\n` +
// // //       `Time: ${newTime}\n` +
// // //       `Pickup: ${newPickup}\n` +
// // //       `Drop: ${newDrop}`
// // //     );
// // //   }
// // // };


// // //   const handleCancel = (index) => {
// // //     const updatedBookings = userData.bookings.filter((_, i) => i !== index);
// // //     const updatedUser = { ...userData, bookings: updatedBookings };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Booking cancelled.');
// // //   };

// // //   const getInvoiceStatus = (booking) => {
// // //     const invoice = userData.invoices?.find(
// // //       (inv) =>
// // //         inv.booking.date === booking.date &&
// // //         inv.booking.time === booking.time &&
// // //         inv.booking.vehicle === booking.vehicle
// // //     );
// // //     return invoice ? invoice.status : 'Not Generated';
// // //   };

// // //   return (
// // //     <div className="dashboard-section profile-section">
// // //       <h3>Profile Information</h3>
// // //       <form onSubmit={handleUpdate} className="profile-form">
// // //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// // //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// // //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// // //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// // //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// // //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// // //         <button type="submit">Update</button>
// // //       </form>

// // //       <div className="booking-history">
// // //         <h4>Service Booking History</h4>
// // //         {userData.bookings?.length > 0 ? (
// // //           <div className="booking-table-container">
// // //             <table className="booking-table">
// // //               <thead>
// // //                 <tr>
// // //                   <th>Serial No</th>
// // //                   <th>Vehicle</th>
// // //                   <th>Payment Status</th>
// // //                   <th>Actions</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {userData.bookings.map((booking, index) => (
// // //                   <tr key={index}>
// // //                     <td>{index + 1}</td>
// // //                     <td>{booking.vehicle}</td>
// // //                     <td>{getInvoiceStatus(booking)}</td>
// // //                     <td>
// // //                       <button onClick={() => handleReschedule(index)}>Reschedule</button>
// // //                       <button onClick={() => handleCancel(index)}>Cancel</button>
// // //                     </td>
// // //                   </tr>
// // //                 ))}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         ) : (
// // //           <p>No bookings yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProfileSection;


// // import React, { useContext, useState, useEffect } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/DashboardComponents.css';

// // function ProfileSection() {
// //   const { userData, setUserData } = useContext(AppContext);
// //   const [form, setForm] = useState(userData);

// //   useEffect(() => {
// //     setForm(userData);
// //   }, [userData]);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setForm((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleUpdate = (e) => {
// //     e.preventDefault();
// //     setUserData(form);
// //     localStorage.setItem('userData', JSON.stringify(form));
// //     alert('Profile updated successfully!');
// //   };

// //   const handleReschedule = (index) => {
// //     const updatedBookings = [...userData.bookings];
// //     const booking = updatedBookings[index];

// //     const newDate = prompt('New Date:', booking.date);
// //     const newTime = prompt('New Time:', booking.time);
// //     const newPickup = prompt('New Pickup:', booking.pickup);
// //     const newDrop = prompt('New Drop:', booking.drop);

// //     if (newDate || newTime || newPickup || newDrop) {
// //       booking.date = newDate;
// //       booking.time = newTime;
// //       booking.pickup = newPickup;
// //       booking.drop = newDrop;
// //       booking.status = 'Rescheduled';

// //       const updatedUser = { ...userData, bookings: updatedBookings };
// //       setUserData(updatedUser);
// //       localStorage.setItem('userData', JSON.stringify(updatedUser));

// //       alert(
// //         `Booking Rescheduled Successfully:\n\n` +
// //         `Vehicle: ${booking.vehicle}\n` +
// //         `Service: ${booking.service}\n` +
// //         `Date: ${newDate}\n` +
// //         `Time: ${newTime}\n` +
// //         `Pickup: ${newPickup}\n` +
// //         `Drop: ${newDrop}`
// //       );
// //     }
// //   };

// //   const handleCancel = (index) => {
// //     const updatedBookings = [...userData.bookings];
// //     updatedBookings[index].status = 'Cancelled';
// //     const updatedUser = { ...userData, bookings: updatedBookings };
// //     setUserData(updatedUser);
// //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// //     alert('Booking cancelled.');
// //   };

// //   return (
// //     <div className="dashboard-section profile-section">
// //       <h3>Profile Information</h3>
// //       <form onSubmit={handleUpdate} className="profile-form">
// //         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
// //         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
// //         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
// //         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
// //         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
// //         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
// //         <button type="submit">Update</button>
// //       </form>

// //       <div className="booking-history">
// //         <h4>Service Booking History</h4>
// //         {userData.bookings?.length > 0 ? (
// //           <div className="booking-table-container">
// //             <table className="booking-table">
// //               <thead>
// //                 <tr>
// //                   <th>Serial No</th>
// //                   <th>Vehicle</th>
// //                   <th>Service Type</th>
// //                   <th>Status</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {userData.bookings.map((booking, index) => (
// //                   <tr key={index}>
// //                     <td>{index + 1}</td>
// //                     <td>{booking.vehicle}</td>
// //                     <td>{booking.status || 'Pending'}</td>
// //                     <td>
// //                       <button onClick={() => handleReschedule(index)}>Reschedule</button>
// //                       <button onClick={() => handleCancel(index)}>Cancel</button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         ) : (
// //           <p>No bookings yet.</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export default ProfileSection;


// import React, { useContext, useState, useEffect } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/DashboardComponents.css';

// function ProfileSection() {
//   const { userData, setUserData } = useContext(AppContext);
//   const [form, setForm] = useState(userData);

//   useEffect(() => {
//     setForm(userData);
//   }, [userData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUpdate = (e) => {
//     e.preventDefault();
//     setUserData(form);
//     localStorage.setItem('userData', JSON.stringify(form));
//     alert('Profile updated successfully!');
//   };

//   const handleReschedule = (index) => {
//     const updatedBookings = [...userData.bookings];
//     const booking = updatedBookings[index];

//     const newDate = prompt('New Date:', booking.date);
//     const newTime = prompt('New Time:', booking.time);
//     const newPickup = prompt('New Pickup:', booking.pickup);
//     const newDrop = prompt('New Drop:', booking.drop);

//     if (newDate && newTime && newPickup && newDrop) {
//       booking.date = newDate;
//       booking.time = newTime;
//       booking.pickup = newPickup;
//       booking.drop = newDrop;
//       booking.status = 'Rescheduled';

//       const updatedUser = { ...userData, bookings: updatedBookings };
//       setUserData(updatedUser);
//       localStorage.setItem('userData', JSON.stringify(updatedUser));

//       alert(
//         `Booking Rescheduled Successfully:\n\n` +
//         `Vehicle: ${booking.vehicle}\n` +
//         `Service: ${booking.service}\n` +
//         `Date: ${newDate}\n` +
//         `Time: ${newTime}\n` +
//         `Pickup: ${newPickup}\n` +
//         `Drop: ${newDrop}`
//       );
//     }
//   };

//   const handleCancel = (index) => {
//     const updatedBookings = [...userData.bookings];
//     updatedBookings[index].status = 'Cancelled';
//     const updatedUser = { ...userData, bookings: updatedBookings };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert('Booking cancelled.');
//   };

//   return (
//     <div className="dashboard-section profile-section">
//       <h3>Profile Information</h3>
//       <form onSubmit={handleUpdate} className="profile-form">
//         <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
//         <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
//         <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
//         <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
//         <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
//         <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
//         <button type="submit">Update</button>
//       </form>

//       <div className="booking-history">
//         <h4>Service Booking History</h4>
//         {userData.bookings?.length > 0 ? (
//           <div className="booking-table-container">
//             <table className="booking-table">
//               <thead>
//                 <tr>
//                   <th>Serial No</th>
//                   <th>Vehicle</th>
//                   <th>Service Type</th>
//                   <th>Status</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {userData.bookings.map((booking, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{booking.vehicle}</td>
//                     <td>{booking.service}</td>
//                     <td>{booking.status || 'Pending'}</td>
//                     <td>
//                       <button onClick={() => handleReschedule(index)}>Reschedule</button>
//                       <button onClick={() => handleCancel(index)}>Cancel</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           <p>No bookings yet.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProfileSection;

//14sept main


import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/DashboardComponents.css';

function ProfileSection() {
  const { userData, setUserData } = useContext(AppContext);
  const [form, setForm] = useState(userData);

  useEffect(() => {
    setForm(userData);
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setUserData(form);
    localStorage.setItem('userData', JSON.stringify(form));
    alert('Profile updated successfully!');
  };

  const handleReschedule = (index) => {
    const updatedBookings = [...userData.bookings];
    const booking = updatedBookings[index];

    const newDate = prompt('New Date:', booking.date);
    const newTime = prompt('New Time:', booking.time);
    const newPickup = prompt('New Pickup:', booking.pickup);
    const newDrop = prompt('New Drop:', booking.drop);

    if (newDate && newTime && newPickup && newDrop) {
      booking.date = newDate;
      booking.time = newTime;
      booking.pickup = newPickup;
      booking.drop = newDrop;
      booking.status = 'Rescheduled';

      const updatedUser = { ...userData, bookings: updatedBookings };
      setUserData(updatedUser);
      localStorage.setItem('userData', JSON.stringify(updatedUser));

      alert(
        `Booking Rescheduled Successfully:\n\n` +
        `Vehicle: ${booking.vehicle}\n` +
        `Service: ${booking.service}\n` +
        `Date: ${newDate}\n` +
        `Time: ${newTime}\n` +
        `Pickup: ${newPickup}\n` +
        `Drop: ${newDrop}`
      );
    }
  };

  const handleCancel = (index) => {
    const updatedBookings = [...userData.bookings];
    updatedBookings[index].status = 'Cancelled';
    const updatedUser = { ...userData, bookings: updatedBookings };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert('Booking cancelled.');
  };

  return (
    <div className="dashboard-section profile-section">
      <h3>Profile Information</h3>
      <form onSubmit={handleUpdate} className="profile-form">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile" />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Alternate Phone" />
        <input name="password" type="password" value={form.password || ''} onChange={handleChange} placeholder="Password" />
        <button type="submit">Update</button>
      </form>

      <div className="booking-history">
        <h4>Service Booking History</h4>
        {userData.bookings?.length > 0 ? (
          <div className="booking-table-container">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>Serial No</th>
                  <th>Vehicle</th>
                  <th>Service Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {userData.bookings.map((booking, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{booking.vehicle}</td>
                    <td>{booking.service}</td>
                    <td>{booking.status || 'Pending'}</td>
                    <td>
                      <button onClick={() => handleReschedule(index)}>Reschedule</button>
                      <button onClick={() => handleCancel(index)}>Cancel</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No bookings yet.</p>
        )}
      </div>
    </div>
  );
}

export default ProfileSection;

// import React, { useState } from 'react';
// import '../../Styles/DashboardComponents.css';

// function VehicleServiceBooking() {
//   const [booking, setBooking] = useState({
//     vehicle: '',
//     service: '',
//     date: '',
//     time: '',
//   });

//   function handleBook(e) {
//     e.preventDefault();
//     alert('Service booked successfully!');
//     setBooking({ vehicle: '', service: '', date: '', time: '' });
//   }

//   return (
//     <div className="service-booking">
//       <h3>Book a Service</h3>
//       <form onSubmit={handleBook}>
//         <input name="vehicle" value={booking.vehicle} onChange={(e) => setBooking({ ...booking, vehicle: e.target.value })} placeholder="Vehicle Name" />
//         <input name="service" value={booking.service} onChange={(e) => setBooking({ ...booking, service: e.target.value })} placeholder="Service Type" />
//         <input type="date" name="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} />
//         <input type="time" name="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} />
//         <button type="submit">Book</button>
//       </form>
//     </div>
//   );
// }

// export default VehicleServiceBooking;

//13sept 1st code  12sept last code
//1st main


// import React, { useState } from 'react';
// import '../../Styles/DashboardComponents.css';

// function VehicleServiceBooking() {
//   const [booking, setBooking] = useState({
//     vehicle: '',
//     service: '',
//     date: '',
//     time: '',
//   });

//   function handleBook(e) {
//     e.preventDefault();
//     alert(`Service booked: ${booking.service}`);
//     setBooking({ vehicle: '', service: '', date: '', time: '' });
//   }

//   return (
//     <div className="dashboard-section">
//       <h3>Book a Service</h3>
//       <form onSubmit={handleBook}>
//         <input
//           name="vehicle"
//           value={booking.vehicle}
//           onChange={(e) => setBooking({ ...booking, vehicle: e.target.value })}
//           placeholder="Vehicle Name"
//           required
//         />

//         <select
//           name="service"
//           value={booking.service}
//           onChange={(e) => setBooking({ ...booking, service: e.target.value })}
//           required
//         >
//           <option value="">Select a service</option>
//           <option value="General Maintenance">General Maintenance</option>
//           <option value="Oil Change">Oil Change</option>
//           <option value="Tire & Wheel Care">Tire & Wheel Care</option>
//           <option value="AC Service">AC Service</option>
//         </select>

//         <input
//           type="date"
//           name="date"
//           value={booking.date}
//           onChange={(e) => setBooking({ ...booking, date: e.target.value })}
//           required
//         />
//         <input
//           type="time"
//           name="time"
//           value={booking.time}
//           onChange={(e) => setBooking({ ...booking, time: e.target.value })}
//           required
//         />
//         <button type="submit">Book</button>
//       </form>
//     </div>
//   );
// }

// export default VehicleServiceBooking;

//sample2 for 13sept
//worked but tried the next and it is main 105


// import React, { useContext, useState } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/DashboardComponents.css';

// function VehicleServiceBooking() {
//   const { userData, setUserData } = useContext(AppContext);
//   const [booking, setBooking] = useState({
//     vehicle: '',
//     service: '',
//     date: '',
//     time: '',
//   });

//   const handleBook = (e) => {
//     e.preventDefault();
//     const updatedBookings = [...(userData.bookings || []), booking];
//     const updatedUser = { ...userData, bookings: updatedBookings };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert(`Service booked: ${booking.service}`);
//     setBooking({ vehicle: '', service: '', date: '', time: '' });
//   };

//   return (
//     <div className="dashboard-section">
//       <h3>Book a Service</h3>
//       <form onSubmit={handleBook}>
//         <select
//           name="vehicle"
//           value={booking.vehicle}
//           onChange={(e) => setBooking({ ...booking, vehicle: e.target.value })}
//           required
//         >
//           <option value="">Select Vehicle</option>
//           {userData.vehicles?.map((v, index) => (
//             <option key={index} value={v.name}>{v.name}</option>
//           ))}
//         </select>

//         <select
//           name="service"
//           value={booking.service}
//           onChange={(e) => setBooking({ ...booking, service: e.target.value })}
//           required
//         >
//           <option value="">Select a service</option>
//           <option value="General Maintenance">General Maintenance</option>
//           <option value="Oil Change">Oil Change</option>
//           <option value="Tire & Wheel Care">Tire & Wheel Care</option>
//           <option value="AC Service">AC Service</option>
//         </select>

//         <input type="date" name="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} required />
//         <input type="time" name="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} required />
//         <button type="submit">Book</button>
//       </form>
//     </div>
//   );
// }

// export default VehicleServiceBooking;


//14sept main


import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/DashboardComponents.css';

function VehicleServiceBooking() {
  const { userData, setUserData } = useContext(AppContext);
  const [booking, setBooking] = useState({
    vehicle: '',
    service: '',
    date: '',
    time: '',
    pickup: '',
    drop: '',
    status: 'Pending',
  });

  const handleBook = (e) => {
    e.preventDefault();
    const updatedBookings = [...(userData.bookings || []), booking];
    const updatedUser = { ...userData, bookings: updatedBookings };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert(`Service booked: ${booking.service}`);
    setBooking({ vehicle: '', service: '', date: '', time: '', pickup: '', drop: '', status: 'Pending' });
  };

  return (
    <div className="dashboard-section">
      <h3>Book a Service</h3>
      <form onSubmit={handleBook}>
        <select value={booking.vehicle} onChange={(e) => setBooking({ ...booking, vehicle: e.target.value })} required>
          <option value="">Select Vehicle</option>
          {userData.vehicles?.map((v, i) => (
            <option key={i} value={v.name}>{v.name}</option>
          ))}
        </select>
        <select value={booking.service} onChange={(e) => setBooking({ ...booking, service: e.target.value })} required>
          <option value="">Select Service</option>
          <option value="General Maintenance">General Maintenance</option>
          <option value="Oil Change">Oil Change</option>
          <option value="Tire & Wheel Care">Tire & Wheel Care</option>
          <option value="AC Service">AC Service</option>
        </select>
        <input type="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} required />
        <input type="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} required />
        <input type="text" value={booking.pickup} onChange={(e) => setBooking({ ...booking, pickup: e.target.value })} placeholder="Pickup Location" required />
        <input type="text" value={booking.drop} onChange={(e) => setBooking({ ...booking, drop: e.target.value })} placeholder="Drop Location" required />
        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default VehicleServiceBooking;



// import React, { useState, useContext } from 'react';
// import { AppContext } from '../Context/AppContext';
// import '../../Styles/DashboardComponents.css';

// function VehicleServiceBooking() {
//   const { addBooking } = useContext(AppContext);
//   const [booking, setBooking] = useState({
//     vehicle: '',
//     service: '',
//     date: '',
//     time: '',
//     pickup: '',
//     drop: '',
//   });

//   const handleBook = (e) => {
//     e.preventDefault();
//     addBooking(booking);
//     alert('Service booked successfully!');
//     setBooking({ vehicle: '', service: '', date: '', time: '', pickup: '', drop: '' });
//   };

//   return (
//     <div className="dashboard-section">
//       <h3>Book a Service</h3>
//       <form onSubmit={handleBook}>
//         <input name="vehicle" value={booking.vehicle} onChange={(e) => setBooking({ ...booking, vehicle: e.target.value })} placeholder="Vehicle Name" required />
//         <select name="service" value={booking.service} onChange={(e) => setBooking({ ...booking, service: e.target.value })} required>
//           <option value="">Select Service Type</option>
//           <option value="General Maintenance">General Maintenance</option>
//           <option value="Oil Change">Oil Change</option>
//           <option value="Tire & Wheel Care">Tire & Wheel Care</option>
//           <option value="AC Service">AC Service</option>
//         </select>
//         <input type="date" name="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} required />
//         <input type="time" name="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} required />
//         <input name="pickup" value={booking.pickup} onChange={(e) => setBooking({ ...booking, pickup: e.target.value })} placeholder="Pickup Location" required />
//         <input name="drop" value={booking.drop} onChange={(e) => setBooking({ ...booking, drop: e.target.value })} placeholder="Drop Location" required />
//         <button type="submit">Book</button>
//       </form>
//     </div>
//   );
// }

// export default VehicleServiceBooking;

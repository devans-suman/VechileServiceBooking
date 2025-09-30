// // // import React, { useState } from 'react';
// // // import ProfileSection from './ProfileSection';
// // // import VehicleRegistration from './VehicleRegistration';
// // // import VehicleServiceBooking from './VehicleServiceBooking';
// // // import '../../Styles/Dashboard.css';
// // // import { useNavigate } from 'react-router-dom';


// // // function Dashboard() {
// // //   const [activeTab, setActiveTab] = useState('profile');
// // //   const navigate = useNavigate();

// // //   return (
// // //     <div className="dashboard-wrapper">
// // //       <div className="userlogin-text" onClick={() => navigate('/User-login')}>User Login</div>


// // //       <div className="dashboard-tabs">
// // //         <span onClick={() => setActiveTab('profile')}>Profile</span>
// // //         <span onClick={() => setActiveTab('booking')}>Service Booking</span>
// // //         <span onClick={() => setActiveTab('vehicle')}>Vehicle Registration</span>
// // //         <span>Invoice Billing</span>
// // //       </div>

// // //       <div className="dashboard-content">
// // //         {activeTab === 'profile' && <ProfileSection />}
// // //         {activeTab === 'booking' && <VehicleServiceBooking />}
// // //         {activeTab === 'vehicle' && <VehicleRegistration />}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default Dashboard;

// // //13main

// // // import React, { useState } from 'react';
// // // import ProfileSection from './ProfileSection';
// // // import VehicleRegistration from './VehicleRegistration';
// // // import VehicleServiceBooking from './VehicleServiceBooking';
// // // import '../../Styles/Dashboard.css';
// // // import { useNavigate } from 'react-router-dom';
// // // import Invoice from './Invoice';

// // // function Dashboard() {
// // //   const [activeTab, setActiveTab] = useState('profile');
// // //   const navigate = useNavigate();

// // //   return (
// // //     <>
// // //       {/* Move User Login to top of page */}
// // //       <div className="userlogin-text" onClick={() => navigate('/User-login')}>
// // //         User Login
// // //       </div>

// // //       <div className="dashboard-wrapper">
// // //         <div className="dashboard-tabs">
// // //           <span onClick={() => setActiveTab('profile')}>Profile</span>
// // //           <span onClick={() => setActiveTab('booking')}>Service Booking</span>
// // //           <span onClick={() => setActiveTab('vehicle')}>Vehicle Registration</span>
// // //           <span onClick={() => setActiveTab('invoice')}>Invoice Billing</span>
// // //         </div>

// // //         <div className="dashboard-content">
// // //           {activeTab === 'profile' && <ProfileSection />}
// // //           {/* {activeTab === 'booking' && <VehicleServiceBooking />} */}
// // //           {activeTab === 'vehicle' && <VehicleRegistration />}
// // //           {activeTab === 'booking' && <VehicleServiceBooking />}
// // //           {activeTab === 'invoice' && <Invoice />}
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // }

// // // export default Dashboard;
// // //xxx
// // // import React from 'react';
// // // import { Link } from 'react-router-dom';

// // // function Dashboard() {
// // //   return (
// // //     <div className="dashboard-section">
// // //       <h3>Dashboard</h3>
// // //       <nav>
// // //         <Link to="/dashboard/profile">Profile</Link>
// // //         <Link to="/dashboard/service">Service Booking</Link>
// // //         <Link to="/dashboard/registration">Vehicle Registration</Link>
// // //         <Link to="/dashboard/invoice">Invoice Billing</Link>
// // //       </nav>
// // //     </div>
// // //   );
// // // }

// // // export default Dashboard;


// // import React, { useState } from 'react';
// // import ProfileSection from './ProfileSection';
// // import VehicleRegistration from './VehicleRegistration';
// // import VehicleServiceBooking from './VehicleServiceBooking';
// // import '../../Styles/Dashboard.css';
// // import { useNavigate } from 'react-router-dom';
// // import Invoice from './Invoice';

// // function Dashboard() {
// //   const [activeTab, setActiveTab] = useState('profile');
// //   const navigate = useNavigate();

// //   return (
// //     <>
// //       {/* Move User Login to top of page */}
// //       <div className="userlogin-text" onClick={() => navigate('/User-login')}>
// //         User Login
// //       </div>

// //       <div className="dashboard-wrapper">
// //         <div className="dashboard-tabs">
// //           <span onClick={() => setActiveTab('profile')}>Profile</span>
// //           <span onClick={() => setActiveTab('booking')}>Service Booking</span>
// //           <span onClick={() => setActiveTab('vehicle')}>Vehicle Registration</span>
// //           <span onClick={() => setActiveTab('invoice')}>Invoice Billing</span>
// //         </div>

// //         <div className="dashboard-content">
// //           {activeTab === 'profile' && <ProfileSection />}
// //           {/* {activeTab === 'booking' && <VehicleServiceBooking />} */}
// //           {activeTab === 'vehicle' && <VehicleRegistration />}
// //           {activeTab === 'booking' && <VehicleServiceBooking />}
// //           {activeTab === 'invoice' && <Invoice />}
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default Dashboard;

// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AppContext } from '../../Context/AppContext';
// import ProfileSection from './ProfileSection';
// import VehicleRegistration from './VehicleRegistration';
// import VehicleServiceBooking from './VehicleServiceBooking';
// import Invoice from './Invoice';
// import '../../Styles/Dashboard.css';

// function Dashboard() {
//   const [activeTab, setActiveTab] = useState('profile');
//   const navigate = useNavigate();
//   const { setIsUserLoggedIn } = useContext(AppContext);

//   const handleLogout = () => {
//     setIsUserLoggedIn(false); // ✅ Only updates login state
//     navigate('/login');       // ✅ Redirects to login page
//   };

//   return (
//     <>
//       {/* Top Navigation Buttons */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px' }}>
//         <div className="userlogin-text" onClick={() => navigate('/user-login')}>
//           User Login
//         </div>
//         <div className="userlogin-text" onClick={handleLogout}>
//           Logout
//         </div>
//       </div>

//       <div className="dashboard-wrapper">
//         <div className="dashboard-tabs">
//           <span onClick={() => setActiveTab('profile')}>Profile</span>
//           <span onClick={() => setActiveTab('booking')}>Service Booking</span>
//           <span onClick={() => setActiveTab('vehicle')}>Vehicle Registration</span>
//           <span onClick={() => setActiveTab('invoice')}>Invoice Billing</span>
//         </div>

//         <div className="dashboard-content">
//           {activeTab === 'profile' && <ProfileSection />}
//           {activeTab === 'vehicle' && <VehicleRegistration />}
//           {activeTab === 'booking' && <VehicleServiceBooking />}
//           {activeTab === 'invoice' && <Invoice />}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Dashboard;

// 14 sept final main


import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../Context/AppContext';
import ProfileSection from './ProfileSection';
import VehicleRegistration from './VehicleRegistration';
import VehicleServiceBooking from './VehicleServiceBooking';
import Invoice from './Invoice';
import '../../Styles/Dashboard.css';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();
  const { setIsUserLoggedIn } = useContext(AppContext);

  const handleLogout = () => {
    setIsUserLoggedIn(false);
    navigate('/login'); // or '/user-login'
  };

  return (
    <>
      {/* Top Right Buttons */}
      <div className="userlogin-container">
        {/* <div className="userlogin-text" onClick={() => navigate('/user-login')}>
          User Login
        </div> */}
        <div className="userlogin-text" onClick={handleLogout}>
          Logout
        </div>
      </div>

      <div className="dashboard-wrapper">
        <div className="dashboard-tabs">
          <span onClick={() => setActiveTab('profile')}>Profile</span>
          <span onClick={() => setActiveTab('booking')}>Service Booking</span>
          <span onClick={() => setActiveTab('vehicle')}>Vehicle Registration</span>
          <span onClick={() => setActiveTab('invoice')}>Invoice Billing</span>
        </div>

        <div className="dashboard-content">
          {activeTab === 'profile' && <ProfileSection />}
          {activeTab === 'vehicle' && <VehicleRegistration />}
          {activeTab === 'booking' && <VehicleServiceBooking />}
          {activeTab === 'invoice' && <Invoice />}
        </div>
      </div>
    </>
  );
}

export default Dashboard;

// // import React from 'react';
// // import AdminProfile from './AdminProfile';
// // import AdminInvoice from './AdminInvoice';
// // import AdminUserDetails from './AdminUserDetails';
// // import AdminServiceApproval from './AdminServiceApproval';
// // import AdminServiceTracker from './AdminServiceTracker';
// // import '../../Styles/AdminDashboardPanel.css';

// // function AdminDashboardPanel() {
// //   return (
// //     <div className="dashboard-section">
// //       <AdminProfile />
// //       <AdminInvoice />
// //       <AdminUserDetails />
// //       <AdminServiceApproval />
// //       <AdminServiceTracker />
// //     </div>
// //   );
// // }

// // export default AdminDashboardPanel;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import AdminProfile from './AdminProfile';
// import AdminInvoice from './AdminInvoice';
// import AdminUserDetails from './AdminUserDetails';
// import AdminServiceApproval from './AdminServiceApproval';
// import AdminServiceTracker from './AdminServiceTracker';
// import '../../Styles/AdminLogin.css';

// function AdminDashboardPanel() {
//   const [activeTab, setActiveTab] = useState('profile');
//   const navigate = useNavigate();

//   return (
//     <>
//       {/* Move Admin Login to top of page */}
//       <div className="userlogin-text" onClick={() => navigate('/')}>
//         Admin Login
//       </div>

//       <div className="dashboard-wrapper">
//         <div className="dashboard-tabs">
//           <span onClick={() => setActiveTab('profile')}>Admin Profile</span>
//           <span onClick={() => setActiveTab('invoice')}>Invoice Panel</span>
//           <span onClick={() => setActiveTab('users')}>User Details</span>
//           <span onClick={() => setActiveTab('approval')}>Service Approval</span>
//           <span onClick={() => setActiveTab('tracker')}>Service Tracker</span>
//         </div>

//         <div className="dashboard-content">
//           {activeTab === 'profile' && <AdminProfile />}
//           {activeTab === 'invoice' && <AdminInvoice />}
//           {activeTab === 'users' && <AdminUserDetails />}
//           {activeTab === 'approval' && <AdminServiceApproval />}
//           {activeTab === 'tracker' && <AdminServiceTracker />}
//         </div>
//       </div>
//     </>
//   );
// }

// export default AdminDashboardPanel;

//14sept main


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminProfile from './AdminProfile';
import AdminInvoice from './AdminInvoice';
import AdminUserDetails from './AdminUserDetails';
import AdminServiceApproval from './AdminServiceApproval';
import AdminServiceTracker from './AdminServiceTracker';
import '../../Styles/AdminLogin.css';
import AdminBooking from './AdminBooking';


function AdminDashboardPanel() {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();

  return (
    <>
      <div className="userlogin-text" onClick={() => navigate('/admin-login')}>
        Admin Login
      </div>

      <div className="dashboard-wrapper">
        <div className="dashboard-tabs">
          <span onClick={() => setActiveTab('profile')}>Admin Profile</span>
          <span onClick={() => setActiveTab('adminbooking')}>Admin Booking</span>
          <span onClick={() => setActiveTab('invoice')}>Invoice Panel</span>
          <span onClick={() => setActiveTab('users')}>User Details</span>
          <span onClick={() => setActiveTab('approval')}>Service Approval</span>
          <span onClick={() => setActiveTab('tracker')}>Service Tracker</span>
        </div>

        <div className="dashboard-content">
          {activeTab === 'profile' && <AdminProfile />}
          {activeTab === 'adminbooking' && <AdminBooking />}
          {activeTab === 'invoice' && <AdminInvoice />}
          {activeTab === 'users' && <AdminUserDetails />}
          {activeTab === 'approval' && <AdminServiceApproval />}
          {activeTab === 'tracker' && <AdminServiceTracker />}
        </div>
      </div>
    </>
  );
}

export default AdminDashboardPanel;

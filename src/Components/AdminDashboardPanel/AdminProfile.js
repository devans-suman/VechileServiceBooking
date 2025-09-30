// import React from 'react';
// import '../../Styles/AdminDashboardPanel.css';

// function AdminProfile() {
//   return (
//     <div className="admin-profile">
//       <h3>Welcome, Admin!</h3>
//       <p>You have successfully logged in. Use the panels below to manage services and users.</p>
//     </div>
//   );
// }

// export default AdminProfile;


//14sept main

import React from 'react';
import '../../Styles/AdminLogin.css';

function AdminProfile() {
  return (
    <div className="admin-login-wrapper">
      <h3 className="admin-login-heading">Welcome, Admin!</h3>
      <p className="admin-login-link">
        You have successfully logged in. Use the dashboard tabs to manage services and users.
      </p>
    </div>
  );
}

export default AdminProfile;

// // // import React, { useContext } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/AdminDashboardPanel.css';

// // // function AdminUserDetails() {
// // //   const { userData } = useContext(AppContext);

// // //   return (
// // //     <div>
// // //       <h4>User Details</h4>
// // //       <p><strong>Name:</strong> {userData.name}</p>
// // //       <p><strong>Email:</strong> {userData.email}</p>
// // //       <p><strong>Mobile:</strong> {userData.mobile}</p>
// // //       <p><strong>Address:</strong> {userData.address}</p>
// // //     </div>
// // //   );
// // // }

// // // export default AdminUserDetails;


// // import React, { useContext } from 'react';
// // import { AppContext } from '../../Context/AppContext';
// // import '../../Styles/AdminLogin.css';

// // function AdminUserDetails() {
// //   const { userData } = useContext(AppContext);

// //   return (
// //     <div className="admin-login-wrapper">
// //       <h3 className="admin-login-heading">User Details</h3>
// //       <p className="admin-login-link"><strong>Name:</strong> {userData.name}</p>
// //       <p className="admin-login-link"><strong>Email:</strong> {userData.email}</p>
// //       <p className="admin-login-link"><strong>Mobile:</strong> {userData.mobile}</p>
// //       <p className="admin-login-link"><strong>Address:</strong> {userData.address}</p>
// //     </div>
// //   );
// // }

// // export default AdminUserDetails;

//14sept main

import React, { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/AdminLogin.css';

function AdminUserDetails() {
  const { userData } = useContext(AppContext);

  // Support both single user and multiple users
  const userList = Array.isArray(userData) ? userData : [userData];

  return (
    <div className="admin-login-wrapper">
      <h3 className="admin-login-heading">User Details</h3>

      {/* ✅ Display total number of users */}
      <p className="admin-login-link" style={{ fontWeight: '600', marginBottom: '20px' }}>
        Total Registered Users: {userList.length}
      </p>

      {/* ✅ Display each user's details */}
      {userList.map((user, index) => (
        <div key={index} style={{ marginBottom: '20px' }}>
          <p className="admin-login-link"><strong>Name:</strong> {user.name}</p>
          <p className="admin-login-link"><strong>Email:</strong> {user.email}</p>
          <p className="admin-login-link"><strong>Mobile:</strong> {user.mobile}</p>
          <p className="admin-login-link"><strong>Address:</strong> {user.address}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminUserDetails;


//sample once 

// import React, { useContext } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/AdminLogin.css';

// function AdminUserDetails() {
//   const { userList } = useContext(AppContext); // ✅ Use userList directly

//   return (
//     <div className="admin-login-wrapper">
//       <h3 className="admin-login-heading">User Details</h3>

//       {/* ✅ Display total number of users */}
//       <p className="admin-login-link" style={{ fontWeight: '600', marginBottom: '20px' }}>
//         Total Registered Users: {userList.length}
//       </p>

//       {/* ✅ Display each user's details */}
//       {userList.map((user, index) => (
//         <div key={index} style={{ marginBottom: '20px' }}>
//           <p className="admin-login-link"><strong>Name:</strong> {user.name}</p>
//           <p className="admin-login-link"><strong>Email:</strong> {user.email}</p>
//           <p className="admin-login-link"><strong>Mobile:</strong> {user.mobile}</p>
//           <p className="admin-login-link"><strong>Address:</strong> {user.address}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminUserDetails;

// today sep12th main
//14sept main
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/Landing.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      <div className="home-text" onClick={() => navigate('/')}>Home</div>
      <h2>Welcome to VSB Portal</h2>
      <h2>Login As</h2>
      <div className="login-card-container">
        <div className="login-card" onClick={() => navigate('/user-login')}>
          <img
            src="https://th.bing.com/th/id/OIP.l9ZSLXztloCwOLd5vLIrLwHaHa"
            alt="User Login"
            className="login-image"
          />
          <h3>User Login</h3>
        </div>

        <div className="login-card" onClick={() => navigate('/admin-login')}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin Login"
            className="login-image"
          />
          <h3>Admin Login</h3>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;




// // src/components/LandingPage.js
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../Styles/Landing.css';

// function LandingPage() {
//   const navigate = useNavigate();

//   return (
//     <div className="landing-wrapper">
//       <h2>Login As</h2>
//       <div className="login-card-container">
//         {/* User Login Card */}
//         <div className="login-card" onClick={() => navigate('/login/user')}>
//           <img
//             src="https://th.bing.com/th/id/OIP.l9ZSLXztloCwOLd5vLIrLwHaHa"
//             alt="User Login"
//             className="login-image"
//           />
//           <h3>User Login</h3>
//         </div>

//         {/* Admin Login Card */}
//         <div className="login-card" onClick={() => navigate('/login/admin')}>
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//             alt="Admin Login"
//             className="login-image"
//           />
//           <h3>Admin Login</h3>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LandingPage;

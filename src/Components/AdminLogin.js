// import React, { useState, useContext } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';
// import '../Styles/AdminLogin.css';

// function AdminLogin() {
//   const { setIsAdmin } = useContext(AppContext);
//   const [form, setForm] = useState({ Email: '', Password: '' });
//   const navigate = useNavigate();

//   function handleInput(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   function loginAdmin() {
//     if (form.Email === 'admin@example.com' && form.Password === 'admin123') {
//       setIsAdmin(true);
//       navigate('/profile');
//     } else {
//       alert('Invalid admin credentials');
//     }
//   }

//   return (
//     <div className="admin-login-wrapper">
//       <h3 className="admin-login-heading">Admin Login</h3>
//       <input
//         name="Email"
//         placeholder="Admin Email"
//         value={form.Email}
//         onChange={handleInput}
//         className="admin-login-input"
//       />
//       <input
//         name="Password"
//         type="password"
//         placeholder="Admin Password"
//         value={form.Password}
//         onChange={handleInput}
//         className="admin-login-input"
//       />
//       <button onClick={loginAdmin} className="admin-login-button">
//         Login as Admin
//       </button>
//       <Link to="/login" className="admin-login-link">Back to Main Login</Link>
//     </div>
//   );
// }

// export default AdminLogin;


//14sepy main

import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../Context/AppContext';
import '../Styles/AdminLogin.css';

function AdminLogin() {
  const { setIsAdmin } = useContext(AppContext);
  const [form, setForm] = useState({ Email: '', Password: '' });
  const navigate = useNavigate();

  function handleInput(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function loginAdmin() {
    if (form.Email === 'admin@example.com' && form.Password === 'admin123') {
      setIsAdmin(true);
      alert('Admin login successful!');
      navigate('/admindashboardpanel');
    } else {
      alert('Invalid admin credentials');
    }
  }

  return (
    <div className="admin-login-wrapper">
      <h3 className="admin-login-heading">Admin Login</h3>
      <input
        name="Email"
        placeholder="Admin Email"
        value={form.Email}
        onChange={handleInput}
        className="admin-login-input"
      />
      <input
        name="Password"
        type="password"
        placeholder="Admin Password"
        value={form.Password}
        onChange={handleInput}
        className="admin-login-input"
      />
      <button onClick={loginAdmin} className="admin-login-button">
        Login as Admin
      </button>
      <Link to="/login" className="admin-login-link">Back to Main Login</Link>
    </div>
  );
}

export default AdminLogin;

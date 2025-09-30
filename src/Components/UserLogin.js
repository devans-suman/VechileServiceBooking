// //12septmain
//13sept main

// import React, { useContext, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';
// import '../Styles/UserLogin.css';

// function UserLogin() {
//   const { setIsUserLoggedIn } = useContext(AppContext);
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   function handleLogin(e) {
//     e.preventDefault();
//     if (form.email && form.password) {
//       setIsUserLoggedIn(true);
//       alert('User login successful!');
//       navigate('/dashboard');
//     } else {
//       alert('Please enter valid credentials');
//     }
//   }

//   return (
//     <div className="user-login-wrapper">
//       <div className="landing-text" onClick={() => navigate('/login')}>Login</div>
//       <h2 className="user-login-heading">User Login</h2>
//       <form className="user-login-form" onSubmit={handleLogin}>
//         {/* <label>Email:</label> */}
//         <input
//           type="email"
//           name="email"
//           placeholder="User Email"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />
//         {/* <label>Password:</label> */}
//         <input
//           type="password"
//           name="password"
//           value={form.password}
//           placeholder="User Password"
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Login</button>
//       </form>
//       <div className="user-login-links">
//         <Link to="/forgotPassword">Forgot Password?</Link>
//         <Link to="/register">New User? Register</Link>
//       </div>
//     </div>
//   );
// }

// export default UserLogin;


// 13sept sample 1

//14sept main


// 3. consume context in function component
import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../Context/AppContext';
import '../Styles/UserLogin.css';

function UserLogin() {
  const { setIsUserLoggedIn, setUserData } = useContext(AppContext);//access context value 
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem('userData'));

    if (!storedUser) {
      alert("You don't have an account");
      return;
    }

    const emailMatches = form.email === storedUser.email;
    const passwordMatches = form.password === storedUser.password;

    if (emailMatches && passwordMatches) {
      setIsUserLoggedIn(true);
      setUserData(storedUser);
      alert('Login successful!');
      navigate('/dashboard');
    } else if (emailMatches || passwordMatches) {
      alert('Invalid email or password');
    } else {
      alert("You don't have an account");
    }
  }

  return (
    <div className="user-login-wrapper">
      <div className="landing-text" onClick={() => navigate('/login')}>Login</div>
      <h2 className="user-login-heading">User Login</h2>
      <form className="user-login-form" onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="User Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          placeholder="User Password"
        />
        <button type="submit">Login</button>
      </form>
      <div className="user-login-links">
        <Link to="/forgotPassword">Forgot Password?</Link>
        <Link to="/register">New User? Register</Link>
      </div>
    </div>
  );
}

export default UserLogin;

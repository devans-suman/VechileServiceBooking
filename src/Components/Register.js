// //today1st
// // import React, { useContext, useState } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import { AppContext } from '../Context/AppContext';
// // import '../Styles/Register.css';

// // function Register() {
// //   const { setUserData } = useContext(AppContext);
// //   const [form, setForm] = useState({
// //     name: '',
// //     email: '',
// //     mobile: '',
// //     address: '',
// //     phone: '',
// //     password: '',
// //   });

// //   const navigate = useNavigate();

// //   function handleChange(e) {
// //     const { name, value } = e.target;
// //     setForm(prev => ({ ...prev, [name]: value }));
// //   }

// //   function handleSubmit(e) {
// //     e.preventDefault();
// //     setUserData(form);
// //     alert('Registration successful! You can now log in.');
// //     navigate('/user-login');
// //   }

// //   return (
// //     <div className="register-wrapper">
// //       <h3 className="register-heading">User Registration</h3>
// //       <form className="register-form" onSubmit={handleSubmit}>
// //         <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
// //         <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
// //         <input type="tel" name="mobile" placeholder="Mobile Number" value={form.mobile} onChange={handleChange} required />
// //         <input type="text" name="address" placeholder="Residential Address" value={form.address} onChange={handleChange} required />
// //         <input type="tel" name="phone" placeholder="Alternate Phone Number" value={form.phone} onChange={handleChange} required />
// //         <input type="password" name="password" placeholder="Create Password" value={form.password} onChange={handleChange} required />
// //         <button type="submit" className="register-button">Register</button>
// //       </form>
// //       <Link to="/user-login" className="register-link">Back to User Login</Link>
// //     </div>
// //   );
// // }

// // export default Register;
// //2nd


// // import React, { useContext, useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import { AppContext } from '../Context/AppContext';

// // function Register() {
// //   const { setUserData, setIsUserLoggedIn } = useContext(AppContext);
// //   const [form, setForm] = useState({
// //     name: '',
// //     email: '',
// //     mobile: '',
// //     address: '',
// //     phone: '',
// //     password: '',
// //   });
// //   const navigate = useNavigate();

// //   function handleRegister(e) {
// //     e.preventDefault();
// //     setUserData({ ...form, bookings: [] });
// //     setIsUserLoggedIn(true);
// //     navigate('/dashboard');
// //   }

// //   return (
// //     <form onSubmit={handleRegister}>
// //       <input name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" />
// //       <input name="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
// //       <input name="mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="Mobile" />
// //       <input name="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" />
// //       <input name="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Alternate Phone" />
// //       <input name="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
// //       <button type="submit">Register</button>
// //     </form>
// //   );
// // }

// // export default Register;

// //dddddddd

// // import React, { useContext, useState } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import { AppContext } from '../Context/AppContext';
// // import '../Styles/Register.css';

// // function Register() {
// //   const { setUserData, setIsUserLoggedIn } = useContext(AppContext);
// //   const [form, setForm] = useState({
// //     name: '',
// //     email: '',
// //     mobile: '',
// //     address: '',
// //     phone: '',
// //     password: '',
// //   });
// //   const navigate = useNavigate();

// //   function handleRegister(e) {
// //     e.preventDefault();
// //     setUserData({ ...form, bookings: [] });
// //     setIsUserLoggedIn(true);
// //     navigate('/dashboard');
// //   }

// //   return (
// //     <div className="register-wrapper">
// //       <h2 className="register-heading">Create Your Account</h2>
// //       <form className="register-form" onSubmit={handleRegister}>
// //         {/* <label>Name</label> */}
// //         <input
// //           name="name"
// //           value={form.name}
// //           onChange={(e) => setForm({ ...form, name: e.target.value })}
// //           placeholder="Enter your name"
// //           required
// //         />

// //         {/* <label>Email</label> */}
// //         <input
// //           name="email"
// //           type="email"
// //           value={form.email}
// //           onChange={(e) => setForm({ ...form, email: e.target.value })}
// //           placeholder="Enter your email"
// //           required
// //         />

// //         {/* <label>Mobile</label> */}
// //         <input
// //           name="mobile"
// //           value={form.mobile}
// //           onChange={(e) => setForm({ ...form, mobile: e.target.value })}
// //           placeholder="Enter your mobile number"
// //           required
// //         />

// //         {/* <label>Address</label> */}
// //         <input
// //           name="address"
// //           value={form.address}
// //           onChange={(e) => setForm({ ...form, address: e.target.value })}
// //           placeholder="Enter your address"
// //           required
// //         />

// //         {/* <label>Alternate Phone</label> */}
// //         <input
// //           name="phone"
// //           value={form.phone}
// //           onChange={(e) => setForm({ ...form, phone: e.target.value })}
// //           placeholder="Enter alternate phone"
// //         />

// //         {/* <label>Password</label> */}
// //         <input
// //           name="password"
// //           type="password"
// //           value={form.password}
// //           onChange={(e) => setForm({ ...form, password: e.target.value })}
// //           placeholder="Create a password"
// //           required
// //         />

// //         <button type="submit">Register</button>
// //       </form>

// //       <div className="register-links">
// //         <p>
// //           Already have an account? <Link to="/user-login">Login here</Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Register;

// //13sept main


// // import React, { useContext, useState } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import { AppContext } from '../Context/AppContext';
// // import '../Styles/Register.css';

// // function Register() {
// //   const { setUserData, setIsUserLoggedIn } = useContext(AppContext);
// //   const [form, setForm] = useState({
// //     name: '',
// //     email: '',
// //     mobile: '',
// //     address: '',
// //     phone: '',
// //     password: '',
// //   });
// //   const navigate = useNavigate();

// //   // Strong password validation pattern
// //   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// //   function handleRegister(e) {
// //     e.preventDefault();

// //     if (!strongPasswordRegex.test(form.password)) {
// //       alert(
// //         'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
// //       );
// //       return;
// //     }

// //     setUserData({ ...form, bookings: [] });
// //     setIsUserLoggedIn(true);
// //     navigate('/dashboard');
// //   }

// //   return (
// //     <div className="register-wrapper">
// //       <h2 className="register-heading">Create Your Account  </h2>
// //       <form className="register-form" onSubmit={handleRegister}>
// //         {/* <label>Name</label> */}
// //         <input
// //           name="name"
// //           value={form.name}
// //           onChange={(e) => setForm({ ...form, name: e.target.value })}
// //           placeholder="Enter your name"
// //           required
// //         />

// //         {/* <label>Email</label> */}
// //         <input
// //           name="email"
// //           type="email"
// //           value={form.email}
// //           onChange={(e) => setForm({ ...form, email: e.target.value })}
// //           placeholder="Enter your email"
// //           required
// //         />

// //         {/* <label>Mobile</label> */}
// //         <input
// //           name="mobile"
// //           value={form.mobile}
// //           onChange={(e) => setForm({ ...form, mobile: e.target.value })}
// //           placeholder="Enter your mobile number"
// //           required
// //         />

// //         {/* <label>Address</label> */}
// //         <input
// //           name="address"
// //           value={form.address}
// //           onChange={(e) => setForm({ ...form, address: e.target.value })}
// //           placeholder="Enter your address"
// //           required
// //         />

// //         {/* <label>Alternate Phone</label> */}
// //         <input
// //           name="phone"
// //           value={form.phone}
// //           onChange={(e) => setForm({ ...form, phone: e.target.value })}
// //           placeholder="Enter alternate phone"
// //         />

// //         {/* <label>Password</label> */}
// //         <input
// //           name="password"
// //           type="password"
// //           value={form.password}
// //           onChange={(e) => setForm({ ...form, password: e.target.value })}
// //           placeholder="Create a strong password"
// //           required
// //         />

// //         <button type="submit">Register</button>
// //       </form>

// //       <div className="register-links">
// //         <p>
// //           Already have an account? <Link to="/user-login">Login here</Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Register;


//13sept sampleupdated1

// import React, { useContext, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';
// import '../Styles/Register.css';

// function Register() {
//   const { setUserData, setIsUserLoggedIn } = useContext(AppContext);
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     address: '',
//     countryCode: '+91',
//     phone: '',
//     password: '',
//   });
//   const navigate = useNavigate();

//   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//   function handleChange(e) {
//     const { name, value } = e.target;

//     if (name === 'phone') {
//       const digits = value.replace(/\D/g, '');
//       if (digits.length <= 10) {
//         setForm((prev) => ({ ...prev, phone: digits }));
//       }
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }
//   }

//   function handleRegister(e) {
//     e.preventDefault();

//     if (form.phone.length !== 10) {
//       alert('Alternate phone number must be exactly 10 digits');
//       return;
//     }

//     if (!strongPasswordRegex.test(form.password)) {
//       alert(
//         'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
//       );
//       return;
//     }

//     const newUser = {
//       ...form,
//       bookings: [],
//       vehicles: [],
//       invoiceStatus: 'Pending',
//     };

//     localStorage.setItem('userData', JSON.stringify(newUser));
//     localStorage.setItem('isUserLoggedIn', 'true');
//     setUserData(newUser);
//     setIsUserLoggedIn(true);
//     alert('Registration successful!');
//     navigate('/dashboard');
//   }

//   return (
//     <div className="register-wrapper">
//       <h2 className="register-heading">Create Your Account</h2>
//       <form className="register-form" onSubmit={handleRegister}>
//         <input
//           name="name"
//           value={form.name}
//           onChange={handleChange}
//           placeholder="Enter your name"
//           required
//         />
//         <input
//           name="email"
//           type="email"
//           value={form.email}
//           onChange={handleChange}
//           placeholder="Enter your email"
//           required
//         />
//         <input
//           name="mobile"
//           value={form.mobile}
//           onChange={handleChange}
//           placeholder="Enter your Mobile Number"
//           required
//         />
//         <input
//           name="address"
//           value={form.address}
//           onChange={handleChange}
//           placeholder="Enter your address"
//           required
//         />

//         <div className="phone-group">
//           <select
//             name="countryCode"
//             value={form.countryCode}
//             onChange={handleChange}
//             required
//           >
//             <option value="+91">+91 (India)</option>
//             <option value="+1">+1 (USA)</option>
//             <option value="+44">+44 (UK)</option>
//             <option value="+61">+61 (Australia)</option>
//           </select>
//           <input
//             name="phone"
//             type="tel"
//             value={form.phone}
//             onChange={handleChange}
//             placeholder="Enter Alternate Number"
//             required
//           />
//         </div>

//         <input
//           name="password"
//           type="password"
//           value={form.password}
//           onChange={handleChange}
//           placeholder="Create a strong password"
//           required
//         />

//         <button type="submit">Register</button>
//       </form>

//       <div className="register-links">
//         <p>
//           Already have an account? <Link to="/user-login">Login here</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;

//2nd sample

// import React, { useContext, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';
// import '../Styles/Register.css';

// function Register() {
//   const { setRegisteredUser } = useContext(AppContext); // updated to store registered user
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     address: '',
//     countryCode: '+91',
//     phone: '',
//     password: '',
//   });
//   const navigate = useNavigate();

//   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//   function handleChange(e) {
//     const { name, value } = e.target;

//     if (name === 'phone') {
//       const digits = value.replace(/\D/g, '');
//       if (digits.length <= 10) {
//         setForm((prev) => ({ ...prev, phone: digits }));
//       }
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }
//   }

//   function handleRegister(e) {
//     e.preventDefault();

//     if (form.phone.length !== 10) {
//       alert('Alternate phone number must be exactly 10 digits');
//       return;
//     }

//     if (!strongPasswordRegex.test(form.password)) {
//       alert(
//         'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
//       );
//       return;
//     }

//     const newUser = {
//       ...form,
//       bookings: [],
//       vehicles: [],
//       invoiceStatus: 'Pending',
//     };

//     localStorage.setItem('userData', JSON.stringify(newUser));
//     if (setRegisteredUser) setRegisteredUser(newUser); // optional context update
//     alert('Registration successful! Please login.');
//     // navigate('/user-login');
//   }

//   return (
//     <div className="register-wrapper">
//       <h2 className="register-heading">Create Your Account</h2>
//       <form className="register-form" onSubmit={handleRegister}>
//         <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
//         <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />
//         <input name="mobile" type="tel" value={form.mobile} onChange={(e) => { 
//           const digits = e.target.value.replace(/\D/g, '');
//           if (digits.length <= 10) {
//           setForm({ ...form, mobile: digits });
//         }
//       }}
//         placeholder="Enter your Mobile Number" required />

//         <input name="address" value={form.address} onChange={handleChange} placeholder="Enter your address" required />

//         <div className="phone-group">
//           <select name="countryCode" value={form.countryCode} onChange={handleChange} required>
//             <option value="+91">+91 (India)</option>
//             <option value="+1">+1 (USA)</option>
//             <option value="+44">+44 (UK)</option>
//             <option value="+61">+61 (Australia)</option>
//           </select>
//           <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Enter Alternate Number" required />
//         </div>

//         <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Create a strong password" required />
//         <button type="submit">Register</button>
//       </form>

//       <div className="register-links">
//         <p>
//           Already have an account? <Link to="/user-login">Login here</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;

//3rd sample

//14sept main
import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../Context/AppContext';
import '../Styles/Register.css';

function Register() {
  const { setRegisteredUser } = useContext(AppContext);
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    countryCode: '+91',
    phone: '',
    password: '',
  });
  const navigate = useNavigate();

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'phone' || name === 'mobile') {
      const digits = value.replace(/\D/g, '');
      if (digits.length <= 10) {
        setForm((prev) => ({ ...prev, [name]: digits }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  function handleRegister(e) {
    e.preventDefault();

    if (form.phone.length !== 10 || form.mobile.length !== 10) {
      alert('Phone numbers must be exactly 10 digits');
      return;
    }

    if (!strongPasswordRegex.test(form.password)) {
      alert(
        'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
      );
      return;
    }

    const existingUser = JSON.parse(localStorage.getItem('userData'));

    if (existingUser) {
      if (existingUser.email === form.email) {
        alert('This email is already registered');
        return;
      }
      if (existingUser.mobile === form.mobile) {
        alert('This mobile number is already registered');
        return;
      }
      if (existingUser.phone === form.phone) {
        alert('This alternate phone number is already registered');
        return;
      }
    }

    const newUser = {
      ...form,
      bookings: [],
      vehicles: [],
      invoiceStatus: 'Pending',
    };

    localStorage.setItem('userData', JSON.stringify(newUser));
    if (setRegisteredUser) setRegisteredUser(newUser);
    alert('Registration successful! Please login.');
    navigate('/user-login');
  }

  return (
    <div className="register-wrapper">
      <h2 className="register-heading">Create Your Account</h2>
      <form className="register-form" onSubmit={handleRegister}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />
        <input
          name="mobile"
          type="tel"
          value={form.mobile}
          onChange={handleChange}
          placeholder="Enter your Mobile Number"
          required
        />
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter your address"
          required
        />

        <div className="phone-group">
          <select
            name="countryCode"
            value={form.countryCode}
            onChange={handleChange}
            required
          >
            <option value="+91">+91 (India)</option>
            <option value="+1">+1 (USA)</option>
            <option value="+44">+44 (UK)</option>
            <option value="+61">+61 (Australia)</option>
          </select>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter Alternate Number"
            required
          />
        </div>

        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a strong password"
          required
        />

        <button type="submit">Register</button>
      </form>

      <div className="register-links">
        <p>
          Already have an account? <Link to="/user-login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

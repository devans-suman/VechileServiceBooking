import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../Context/AppContext';
import '../Styles/UserManagement.css';
 
export default function UserManagement() {
  const { users, setUsers, currentUser, setCurrentUser, bookings, isAdmin, setIsAdmin} = useContext(AppContext);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    Name: "", Email: "", Phone: "", Address: "", Password: ""
  });
 
 
  function handleInput(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }


    function registerUser() {
  if (!form.Name || !form.Email || !form.Phone || !form.Address || !form.Password) {
    alert("All fields including password are required.");
    return;
  }
 
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
 
  if (!strongPasswordRegex.test(form.Password)) {
    alert("Password must be at least 6 characters long and include uppercase, lowercase, number, and special character.");
    return;
  }
  if (users.find(u => u.Email === form.Email)) {
    alert("Email already registered");
    return;
  }
 
  const newUser = {
    UserID: users.length + 1,
    Name: form.Name,
    Email: form.Email,
    Phone: form.Phone,
    Address: form.Address,
    PasswordHash: form.Password
  };
 
  setUsers([...users, newUser]);
  alert("Registered! Please login.");
  setMode("login");
  setForm({ Name: "", Email: "", Phone: "", Address: "", Password: "" });
}
 
 
  function loginUser() {
    const user = users.find(u => u.Email === form.Email && u.PasswordHash === form.Password);
    if (user) {
      setCurrentUser(user);
      setMode("profile");
    } else {
      alert("Invalid credentials");
    }
  }
 
  function loginAdmin() {
    if (form.Email === "admin@example.com" && form.Password === "admin123") {
      setIsAdmin(true);
      alert("Admin logged in!");
    } else {
      alert("Invalid admin credentials");
    }
  }
 
  function updateProfile() {
    const updatedUser = {
      ...currentUser,
      Name: form.Name,
      Phone: form.Phone,
      Address: form.Address
    };
    setUsers(users.map(u => u.UserID === currentUser.UserID ? updatedUser : u));
    setCurrentUser(updatedUser);
    alert("Profile updated");
  }
 
  function logout() {
    setCurrentUser(null);
    setIsAdmin(false);
    setMode("login");
  }
 
  // Fix: Ensure form is populated when currentUser is present
  useEffect(() => {
    if (currentUser) {
      setMode("profile");
      setForm({
        Name: currentUser.Name,
        Email: currentUser.Email,
        Phone: currentUser.Phone,
        Address: currentUser.Address,
        Password: ""
      });
    }
  }, [currentUser]);
 
  return (
    <div className="user-container">
      {!currentUser && !isAdmin && (
        <>
          {mode === "login" && (
            <>
              <h3 className="user-title">Login</h3>
              <h4>User Login</h4>
              <input className="user-input" name="Email" placeholder="example@gmail.com" value={form.Email} onChange={handleInput} />
              <input className="user-input" name="Password" type="password" placeholder="Enter your password" value={form.Password} onChange={handleInput} />
              <button className="user-button" onClick={loginUser}>Login</button>
              <p>Don't have an account? <button className="user-button" onClick={() => { setMode("register"); setForm({ Name: "", Email: "", Phone: "", Address: "", Password: "" }); }}>Register</button></p>
              <p>Are you an admin? <button className="user-button" onClick={() => { setMode("admin"); setForm({ Email: "", Password: "" }); }}>Admin Login</button></p>
            </>
          )}
 
          {mode === "register" && (
            <>
              <h4>Register</h4>
              <input className="user-input" name="Name" placeholder="Name" value={form.Name} onChange={handleInput} />
              <input className="user-input" name="Email" placeholder="Email" value={form.Email} onChange={handleInput} />
              <input className="user-input" name="Phone" placeholder="Phone" value={form.Phone} onChange={handleInput} />
              <input className="user-input" name="Address" placeholder="Address" value={form.Address} onChange={handleInput} />
              <input className="user-input" name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleInput} />
              <button className="user-button" onClick={registerUser}>Register</button>
              <p>Already have an account? <button className="user-button" onClick={() => { setMode("login"); setForm({ Name: "", Email: "", Phone: "", Address: "", Password: "" }); }}>Login</button></p>
            </>
          )}
 
          {mode === "admin" && (
            <>
              <h4>Admin Login</h4>
              <input className="user-input" name="Email" placeholder="Admin email" value={form.Email} onChange={handleInput} />
              <input className="user-input" name="Password" type="password" placeholder="Admin password" value={form.Password} onChange={handleInput} />
              <button className="user-button" onClick={loginAdmin}>Login as Admin</button>
              <p>Back to <button className="user-button" onClick={() => setMode("login")}>User Login</button></p>
            </>
          )}
        </>
      )}
 
      {currentUser && (
        <>
          <h4>Profile</h4>
          <input className="user-input" name="Name" placeholder="Name" value={form.Name} onChange={handleInput} />
          <input className="user-input" name="Email" placeholder="Email" value={form.Email} disabled />
          <input className="user-input" name="Phone" placeholder="Phone" value={form.Phone} onChange={handleInput} />
          <input className="user-input" name="Address" placeholder="Address" value={form.Address} onChange={handleInput} />
          <button className="user-button" onClick={updateProfile}>Update Profile</button>
          <button className="user-button" onClick={logout}>Logout</button>
 
          <h4>Service Booking History</h4>
          <ul className="user-list">
            {bookings.filter(b => b.UserID === currentUser.UserID).map(b => (
              <li className="user-list-item" key={b.BookingID}>
               ServiceCenterID: {b.ServiceCenterID}, Status: {b.Status}
              </li>
            ))}
            {bookings.filter(b => b.UserID === currentUser.UserID).length === 0 && (
              <li className="user-list-item">No bookings yet</li>
            )}
          </ul>
        </>
      )}
 
      {isAdmin && (
        <>
          <h4>Welcome Admin</h4>
          <p>You are logged in as admin. You can manage service centers, view all bookings, etc.</p>
          <button className="user-button" onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}


// src/components/UserManagement.js
// import React, { useState, useContext, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';
// import '../Styles/UserManagement.css';

// export default function UserManagement() {
//   const { mode } = useParams(); // 'user' or 'admin'
//   const navigate = useNavigate();

//   const {
//     users, setUsers,
//     currentUser, setCurrentUser,
//     bookings,
//     isAdmin, setIsAdmin
//   } = useContext(AppContext);

//   const [form, setForm] = useState({
//     Name: "", Email: "", Phone: "", Address: "", Password: ""
//   });

//   const [view, setView] = useState(mode === 'admin' ? 'admin' : 'login');

//   useEffect(() => {
//     if (currentUser) {
//       setView("profile");
//       setForm({
//         Name: currentUser.Name,
//         Email: currentUser.Email,
//         Phone: currentUser.Phone,
//         Address: currentUser.Address,
//         Password: ""
//       });
//     }
//   }, [currentUser]);

//   function handleInput(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   function registerUser() {
//     const { Name, Email, Phone, Address, Password } = form;
//     if (!Name || !Email || !Phone || !Address || !Password) {
//       alert("All fields are required.");
//       return;
//     }

//     const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
//     if (!strongPasswordRegex.test(Password)) {
//       alert("Password must include uppercase, lowercase, number, and special character.");
//       return;
//     }

//     if (users.find(u => u.Email === Email)) {
//       alert("Email already registered.");
//       return;
//     }

//     const newUser = {
//       UserID: users.length + 1,
//       Name, Email, Phone, Address,
//       PasswordHash: Password
//     };

//     setUsers([...users, newUser]);
//     alert("Registered successfully!");
//     setView("login");
//     setForm({ Name: "", Email: "", Phone: "", Address: "", Password: "" });
//   }

//   function loginUser() {
//     const user = users.find(u => u.Email === form.Email && u.PasswordHash === form.Password);
//     if (user) {
//       setCurrentUser(user);
//     } else {
//       alert("Invalid credentials.");
//     }
//   }

//   function loginAdmin() {
//     if (form.Email === "admin@example.com" && form.Password === "admin123") {
//       setIsAdmin(true);
//       alert("Admin logged in!");
//     } else {
//       alert("Invalid admin credentials.");
//     }
//   }

//   function updateProfile() {
//     const updatedUser = {
//       ...currentUser,
//       Name: form.Name,
//       Phone: form.Phone,
//       Address: form.Address
//     };
//     setUsers(users.map(u => u.UserID === currentUser.UserID ? updatedUser : u));
//     setCurrentUser(updatedUser);
//     alert("Profile updated.");
//   }

//   function logout() {
//     setCurrentUser(null);
//     setIsAdmin(false);
//     setView(mode === 'admin' ? 'admin' : 'login');
//     navigate('/');
//   }

//   return (
//     <div className="user-container">
//       {!currentUser && !isAdmin && (
//         <>
//           {view === "login" && (
//             <>
//               <h3>User Login</h3>
//               <input name="Email" placeholder="Email" value={form.Email} onChange={handleInput} />
//               <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleInput} />
//               <button onClick={loginUser}>Login</button>
//               <p>Don't have an account? <button onClick={() => setView("register")}>Register</button></p>
//             </>
//           )}

//           {view === "register" && (
//             <>
//               <h3>Register</h3>
//               <input name="Name" placeholder="Name" value={form.Name} onChange={handleInput} />
//               <input name="Email" placeholder="Email" value={form.Email} onChange={handleInput} />
//               <input name="Phone" placeholder="Phone" value={form.Phone} onChange={handleInput} />
//               <input name="Address" placeholder="Address" value={form.Address} onChange={handleInput} />
//               <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleInput} />
//               <button onClick={registerUser}>Register</button>
//               <p>Already have an account? <button onClick={() => setView("login")}>Login</button></p>
//             </>
//           )}

//           {view === "admin" && (
//             <>
//               <h3>Admin Login</h3>
//               <input name="Email" placeholder="Admin Email" value={form.Email} onChange={handleInput} />
//               <input name="Password" type="password" placeholder="Admin Password" value={form.Password} onChange={handleInput} />
//               <button onClick={loginAdmin}>Login as Admin</button>
//               <p>Back to <button onClick={() => setView("login")}>User Login</button></p>
//             </>
//           )}
//         </>
//       )}

//       {currentUser && (
//         <>
//           <h3>Profile</h3>
//           <input name="Name" value={form.Name} onChange={handleInput} />
//           <input name="Email" value={form.Email} disabled />
//           <input name="Phone" value={form.Phone} onChange={handleInput} />
//           <input name="Address" value={form.Address} onChange={handleInput} />
//           <button onClick={updateProfile}>Update Profile</button>
//           <button onClick={logout}>Logout</button>

//           <h4>Booking History</h4>
//           <ul>
//             {bookings.filter(b => b.UserID === currentUser.UserID).map(b => (
//               <li key={b.BookingID}>
//                 ServiceCenterID: {b.ServiceCenterID}, Status: {b.Status}
//               </li>
//             ))}
//           </ul>
//         </>
//       )}

//       {isAdmin && (
//         <>
//           <h3>Welcome Admin</h3>
//           <p>You are logged in as admin. You can manage service centers and view bookings.</p>
//           <button onClick={logout}>Logout</button>
//         </>
//       )}
//     </div>
//   );
// }



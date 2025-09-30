// // // // import React, { useState } from 'react';
// // // // import '../../Styles/DashboardComponents.css';

// // // // function VehicleRegistration() {
// // // //   const [vehicle, setVehicle] = useState({
// // // //     name: '',
// // // //     number: '',
// // // //     model: '',
// // // //   });

// // // //   function handleRegister(e) {
// // // //     e.preventDefault();
// // // //     alert('Vehicle registered successfully!');
// // // //     setVehicle({ name: '', number: '', model: '' });
// // // //   }

// // // //   return (
// // // //     <div className="vehicle-registration">
// // // //       <h3>Register Vehicle</h3>
// // // //       <form onSubmit={handleRegister}>
// // // //         <input name="name" value={vehicle.name} onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })} placeholder="Vehicle Name" />
// // // //         <input name="number" value={vehicle.number} onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })} placeholder="Vehicle Number" />
// // // //         <input name="model" value={vehicle.model} onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })} placeholder="Model" />
// // // //         <button type="submit">Register</button>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default VehicleRegistration;

// // //sample2

// // // import React, { useContext, useState } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';

// // // function VehicleRegistration() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [vehicle, setVehicle] = useState({ name: '', number: '', model: '' });

// // //   const handleRegister = (e) => {
// // //     e.preventDefault();
// // //     const updatedVehicles = [...(userData.vehicles || []), vehicle];
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Vehicle registered successfully!');
// // //     setVehicle({ name: '', number: '', model: '' });
// // //   };

// // //   const handleVehicleChange = (index, field, value) => {
// // //     const updatedVehicles = [...userData.vehicles];
// // //     updatedVehicles[index][field] = value;
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //   };

// // //   return (
// // //     <div className="vehicle-registration">
// // //       <h3>Register Vehicle</h3>
// // //       <form onSubmit={handleRegister}>
// // //         <input name="name" value={vehicle.name} onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })} placeholder="Vehicle Name" />
// // //         <input name="number" value={vehicle.number} onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })} placeholder="Vehicle Number" />
// // //         <input name="model" value={vehicle.model} onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })} placeholder="Model" />
// // //         <button type="submit">Register</button>
// // //       </form>

// // //       <h4>Registered Vehicles</h4>
// // //       {userData.vehicles?.length > 0 ? (
// // //         userData.vehicles.map((v, index) => (
// // //           <div key={index}>
// // //             <input value={v.name} onChange={(e) => handleVehicleChange(index, 'name', e.target.value)} placeholder="Vehicle Name" />
// // //             <input value={v.number} onChange={(e) => handleVehicleChange(index, 'number', e.target.value)} placeholder="Vehicle Number" />
// // //             <input value={v.model} onChange={(e) => handleVehicleChange(index, 'model', e.target.value)} placeholder="Model" />
// // //           </div>
// // //         ))
// // //       ) : (
// // //         <p>No vehicles registered yet.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default VehicleRegistration;


// // //sample3


// // // import React, { useContext, useState } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';
// // // import '../../Styles/VehicleRegistration.css'; // ✅ New CSS file

// // // function VehicleRegistration() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [vehicle, setVehicle] = useState({ name: '', number: '', model: '' });

// // //   const handleRegister = (e) => {
// // //     e.preventDefault();
// // //     const updatedVehicles = [...(userData.vehicles || []), vehicle];
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Vehicle registered successfully!');
// // //     setVehicle({ name: '', number: '', model: '' });
// // //   };

// // //   const handleVehicleChange = (index, field, value) => {
// // //     const updatedVehicles = [...userData.vehicles];
// // //     updatedVehicles[index][field] = value;
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //   };

// // //   return (
// // //     <div className="dashboard-section vehicle-registration-section">
// // //       <h3>Register Vehicle</h3>
// // //       <form className="vehicle-form" onSubmit={handleRegister}>
// // //         <input
// // //           name="name"
// // //           value={vehicle.name}
// // //           onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })}
// // //           placeholder="Vehicle Name"
// // //           required
// // //         />
// // //         <input
// // //           name="number"
// // //           value={vehicle.number}
// // //           onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })}
// // //           placeholder="Vehicle Number"
// // //           required
// // //         />
// // //         <input
// // //           name="model"
// // //           value={vehicle.model}
// // //           onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
// // //           placeholder="Model"
// // //           required
// // //         />
// // //         <button type="submit">Register</button>
// // //       </form>

// // //       <div className="vehicle-list">
// // //         <h4>Registered Vehicles</h4>
// // //         {userData.vehicles?.length > 0 ? (
// // //           userData.vehicles.map((v, index) => (
// // //             <div key={index} className="vehicle-card">
// // //               <input
// // //                 value={v.name}
// // //                 onChange={(e) => handleVehicleChange(index, 'name', e.target.value)}
// // //                 placeholder="Vehicle Name"
// // //               />
// // //               <input
// // //                 value={v.number}
// // //                 onChange={(e) => handleVehicleChange(index, 'number', e.target.value)}
// // //                 placeholder="Vehicle Number"
// // //               />
// // //               <input
// // //                 value={v.model}
// // //                 onChange={(e) => handleVehicleChange(index, 'model', e.target.value)}
// // //                 placeholder="Model"
// // //               />
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p className="no-vehicles">No vehicles registered yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default VehicleRegistration;

// // //sample4


// // // import React, { useContext, useState } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';
// // // import '../../Styles/VehicleRegistration.css'; // Custom styles for this component

// // // function VehicleRegistration() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [vehicle, setVehicle] = useState({ name: '', number: '', model: '' });

// // //   const handleRegister = (e) => {
// // //     e.preventDefault();
// // //     const updatedVehicles = [...(userData.vehicles || []), vehicle];
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Vehicle registered successfully!');
// // //     setVehicle({ name: '', number: '', model: '' });
// // //   };

// // //   const handleVehicleChange = (index, field, value) => {
// // //     const updatedVehicles = [...userData.vehicles];
// // //     updatedVehicles[index][field] = value;
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //   };

// // //   return (
// // //     <div className="dashboard-section vehicle-registration-section">
// // //       <h3>Register Vehicle</h3>
// // //       <form className="vehicle-form" onSubmit={handleRegister}>
// // //         <input
// // //           name="name"
// // //           value={vehicle.name}
// // //           onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })}
// // //           placeholder="Vehicle Name"
// // //           required
// // //         />
// // //         <input
// // //           name="number"
// // //           value={vehicle.number}
// // //           onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })}
// // //           placeholder="Vehicle Number"
// // //           required
// // //         />
// // //         <input
// // //           name="model"
// // //           value={vehicle.model}
// // //           onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
// // //           placeholder="Model"
// // //           required
// // //         />
// // //         <button type="submit">Register</button>
// // //       </form>

// // //       <div className="vehicle-list">
// // //         <h4>Registered Vehicles</h4>
// // //         {userData.vehicles?.length > 0 ? (
// // //           userData.vehicles.map((v, index) => (
// // //             <div key={index} className="vehicle-card">
// // //               <p className="vehicle-summary">{`${v.name} - ${v.model} (${v.number})`}</p>
// // //               <div className="vehicle-edit">
// // //                 <input
// // //                   value={v.name}
// // //                   onChange={(e) => handleVehicleChange(index, 'name', e.target.value)}
// // //                   placeholder="Edit Name"
// // //                 />
// // //                 <input
// // //                   value={v.number}
// // //                   onChange={(e) => handleVehicleChange(index, 'number', e.target.value)}
// // //                   placeholder="Edit Number"
// // //                 />
// // //                 <input
// // //                   value={v.model}
// // //                   onChange={(e) => handleVehicleChange(index, 'model', e.target.value)}
// // //                   placeholder="Edit Model"
// // //                 />
// // //               </div>
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p className="no-vehicles">No vehicles registered yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default VehicleRegistration;
// // //sample4

// // // import React, { useContext, useState } from 'react';
// // // import { AppContext } from '../../Context/AppContext';
// // // import '../../Styles/DashboardComponents.css';
// // // import '../../Styles/VehicleRegistration.css';

// // // function VehicleRegistration() {
// // //   const { userData, setUserData } = useContext(AppContext);
// // //   const [vehicle, setVehicle] = useState({ name: '', number: '', model: '' });
// // //   const [editIndex, setEditIndex] = useState(null);

// // //   const handleRegister = (e) => {
// // //     e.preventDefault();
// // //     const updatedVehicles = [...(userData.vehicles || []), vehicle];
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //     alert('Vehicle registered successfully!');
// // //     setVehicle({ name: '', number: '', model: '' });
// // //   };

// // //   const handleVehicleChange = (index, field, value) => {
// // //     const updatedVehicles = [...userData.vehicles];
// // //     updatedVehicles[index][field] = value;
// // //     const updatedUser = { ...userData, vehicles: updatedVehicles };
// // //     setUserData(updatedUser);
// // //     localStorage.setItem('userData', JSON.stringify(updatedUser));
// // //   };

// // //   return (
// // //     <div className="dashboard-section vehicle-registration-section">
// // //       <h3>Register Vehicle</h3>
// // //       <form className="vehicle-form" onSubmit={handleRegister}>
// // //         <input
// // //           name="name"
// // //           value={vehicle.name}
// // //           onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })}
// // //           placeholder="Vehicle Name"
// // //           required
// // //         />
// // //         <input
// // //           name="number"
// // //           value={vehicle.number}
// // //           onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })}
// // //           placeholder="Vehicle Number"
// // //           required
// // //         />
// // //         <input
// // //           name="model"
// // //           value={vehicle.model}
// // //           onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
// // //           placeholder="Model"
// // //           required
// // //         />
// // //         <button type="submit">Register</button>
// // //       </form>

// // //       <div className="vehicle-list">
// // //         <h4>Registered Vehicles</h4>
// // //         {userData.vehicles?.length > 0 ? (
// // //           userData.vehicles.map((v, index) => (
// // //             <div key={index} className="vehicle-line">
// // //               {editIndex === index ? (
// // //                 <>
// // //                   <input
// // //                     value={v.name}
// // //                     onChange={(e) => handleVehicleChange(index, 'name', e.target.value)}
// // //                     placeholder="Name"
// // //                   />
// // //                   <input
// // //                     value={v.model}
// // //                     onChange={(e) => handleVehicleChange(index, 'model', e.target.value)}
// // //                     placeholder="Model"
// // //                   />
// // //                   <input
// // //                     value={v.number}
// // //                     onChange={(e) => handleVehicleChange(index, 'number', e.target.value)}
// // //                     placeholder="Number"
// // //                   />
// // //                   <button onClick={() => setEditIndex(null)}>Save</button>
// // //                 </>
// // //               ) : (
// // //                 <>
// // //                   <span>{`${v.name} - ${v.model} (${v.number})`}</span>
// // //                   <button className="update-link" onClick={() => setEditIndex(index)}>Update</button>
// // //                 </>
// // //               )}
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p className="no-vehicles">No vehicles registered yet.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default VehicleRegistration;

// // // sample5

// // //worked but next....and main
// //14sept main 


import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext';
import '../../Styles/DashboardComponents.css';
import '../../Styles/VehicleRegistration.css';

function VehicleRegistration() {
  const { userData, setUserData } = useContext(AppContext);
  const [vehicle, setVehicle] = useState({ name: '', number: '', model: '' });
  const [editIndex, setEditIndex] = useState(null);

  const handleRegister = (e) => {
    e.preventDefault();
    const updatedVehicles = [...(userData.vehicles || []), vehicle];
    const updatedUser = { ...userData, vehicles: updatedVehicles };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    alert('Vehicle registered successfully!');
    setVehicle({ name: '', number: '', model: '' });
  };

  const handleVehicleChange = (index, field, value) => {
    const updatedVehicles = [...userData.vehicles];
    updatedVehicles[index][field] = value;
    const updatedUser = { ...userData, vehicles: updatedVehicles };
    setUserData(updatedUser);
    localStorage.setItem('userData', JSON.stringify(updatedUser));
  };

  return (
    <div className="dashboard-section vehicle-registration-section">
      <h3>Register Vehicle</h3>
      <form className="vehicle-form" onSubmit={handleRegister}>
        <input
          name="name"
          value={vehicle.name}
          onChange={(e) => setVehicle({ ...vehicle, name: e.target.value })}
          placeholder="Vehicle Name"
          required
        />
        <input
          name="number"
          value={vehicle.number}
          onChange={(e) => setVehicle({ ...vehicle, number: e.target.value })}
          placeholder="Vehicle Number"
          required
        />
        <input
          name="model"
          value={vehicle.model}
          onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
          placeholder="Model"
          required
        />
        <button type="submit">Register</button>
      </form>

      <div className="vehicle-list">
        <h4>Registered Vehicles</h4>
        {userData.vehicles?.length > 0 ? (
          userData.vehicles.map((v, index) => (
            <div key={index} className="vehicle-line">
              {editIndex === index ? (
                <>
                  <input
                    value={v.name}
                    onChange={(e) => handleVehicleChange(index, 'name', e.target.value)}
                    placeholder="Name"
                  />
                  <input
                    value={v.model}
                    onChange={(e) => handleVehicleChange(index, 'model', e.target.value)}
                    placeholder="Model"
                  />
                  <input
                    value={v.number}
                    onChange={(e) => handleVehicleChange(index, 'number', e.target.value)}
                    placeholder="Number"
                  />
                  <button onClick={() => setEditIndex(null)}>Save</button>
                </>
              ) : (
                <>
                  <span>{`${v.name} - ${v.model} (${v.number})`}</span>
                  <button className="update-link" onClick={() => setEditIndex(index)}>Update</button>
                </>
              )}
            </div>
          ))
        ) : (
          <p className="no-vehicles">No vehicles registered yet.</p>
        )}
      </div>
    </div>
  );
}

export default VehicleRegistration;


// //important and included remove vehicle but som changes need to be made.

// import React, { useState, useContext } from 'react';
// import { AppContext } from '../../Context/AppContext';
// import '../../Styles/AdminLogin.css'; // Reusing consistent styles

// function VehicleRegistration() {
//   const { userData, setUserData } = useContext(AppContext);
//   const [vehicle, setVehicle] = useState({
//     number: '',
//     model: '',
//     type: '',
//     color: ''
//   });

//   const handleChange = (e) => {
//     setVehicle({ ...vehicle, [e.target.name]: e.target.value });
//   };

//   const registerVehicle = () => {
//     if (vehicle.number && vehicle.model && vehicle.type && vehicle.color) {
//       const updatedVehicles = [...userData.vehicles, vehicle];
//       const updatedUser = { ...userData, vehicles: updatedVehicles };
//       setUserData(updatedUser);
//       localStorage.setItem('userData', JSON.stringify(updatedUser));
//       alert('Vehicle registered successfully!');
//       setVehicle({ number: '', model: '', type: '', color: '' });
//     } else {
//       alert('Please fill in all vehicle details.');
//     }
//   };

//   const removeVehicle = (index) => {
//     const updatedVehicles = userData.vehicles.filter((_, i) => i !== index);
//     const updatedUser = { ...userData, vehicles: updatedVehicles };
//     setUserData(updatedUser);
//     localStorage.setItem('userData', JSON.stringify(updatedUser));
//     alert('Vehicle removed successfully.');
//   };

//   return (
//     <div className="admin-login-wrapper">
//       <h3 className="admin-login-heading">Vehicle Registration</h3>

//       <input
//         name="number"
//         placeholder="Vehicle Number"
//         value={vehicle.number}
//         onChange={handleChange}
//         className="admin-login-input"
//       />
//       <input
//         name="model"
//         placeholder="Model"
//         value={vehicle.model}
//         onChange={handleChange}
//         className="admin-login-input"
//       />
//       <input
//         name="type"
//         placeholder="Type (e.g. Sedan, SUV)"
//         value={vehicle.type}
//         onChange={handleChange}
//         className="admin-login-input"
//       />
//       <input
//         name="color"
//         placeholder="Color"
//         value={vehicle.color}
//         onChange={handleChange}
//         className="admin-login-input"
//       />

//       <button onClick={registerVehicle} className="admin-login-button">
//         Register Vehicle
//       </button>

//       <h4 className="admin-login-heading" style={{ marginTop: '30px' }}>Registered Vehicles</h4>
//       {userData.vehicles.length > 0 ? (
//         userData.vehicles.map((v, index) => (
//           <div key={index} className="admin-login-input">
//             <p><strong>Number:</strong> {v.number}</p>
//             <p><strong>Model:</strong> {v.model}</p>
//             <p><strong>Type:</strong> {v.type}</p>
//             <p><strong>Color:</strong> {v.color}</p>
//             <button onClick={() => removeVehicle(index)} className="admin-login-button">
//               Remove Vehicle
//             </button>
//           </div>
//         ))
//       ) : (
//         <p className="admin-login-link">No vehicles registered yet.</p>
//       )}
//     </div>
//   );
// }

// export default VehicleRegistration;
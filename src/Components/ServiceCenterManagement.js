import React, { useState, useContext } from 'react';
import { AppContext } from '../Context/AppContext';
 
export default function ServiceCenterManagement() {
  const {
    serviceCenters, setServiceCenters,
    serviceTypes, setServiceTypes,
    isAdmin
  } = useContext(AppContext);
 
  const [centerForm, setCenterForm] = useState({ Name: '', Location: '', Contact: '' });
  const [typeForm, setTypeForm] = useState({ Description: '', Price: '' });
 
  function addServiceCenter() {
    if (!centerForm.Name || !centerForm.Location || !centerForm.Contact) {
      alert("All fields are required for service center.");
      return;
    }
 
    const newCenter = {
      ServiceCenterID: serviceCenters.length + 1,
      ...centerForm
    };
    setServiceCenters([...serviceCenters, newCenter]);
    alert("Service center added!");
    setCenterForm({ Name: '', Location: '', Contact: '' });
  }
 
  function addServiceType() {
    if (!typeForm.Description || !typeForm.Price) {
      alert("All fields are required for service type.");
      return;
    }
 
    const newType = {
      ServiceTypeID: serviceTypes.length + 1,
      ...typeForm
    };
    setServiceTypes([...serviceTypes, newType]);
    alert("Service type added!");
    setTypeForm({ Description: '', Price: '' });
  }
 
  if (!isAdmin) return <p>Access Denied. Admins only.</p>;
 
  return (
    <div style={{ border: '1px solid #ccc', padding: 10 }}>
      <h3>Manage Service Centers</h3>
      <input name="Name" placeholder="Name" value={centerForm.Name} onChange={e => setCenterForm({ ...centerForm, Name: e.target.value })} />
      <input name="Location" placeholder="Location" value={centerForm.Location} onChange={e => setCenterForm({ ...centerForm, Location: e.target.value })} />
      <input name="Contact" placeholder="Contact" value={centerForm.Contact} onChange={e => setCenterForm({ ...centerForm, Contact: e.target.value })} />
      <button onClick={addServiceCenter}>Add Center</button>
 
      <h3>Manage Service Types</h3>
      <input name="Description" placeholder="Description" value={typeForm.Description} onChange={e => setTypeForm({ ...typeForm, Description: e.target.value })} />
      <input name="Price" placeholder="Price" value={typeForm.Price} onChange={e => setTypeForm({ ...typeForm, Price: e.target.value })} />
      <button onClick={addServiceType}>Add Type</button>
    </div>
  );
}
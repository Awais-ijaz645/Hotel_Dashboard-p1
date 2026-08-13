import React, { useState } from 'react';
import axios from 'axios';

function LeadFormPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    status: 'new',
  });

  const [responseMessage, setResponseMessage] = useState('');
  const [errorList, setErrorList] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponseMessage('');
    setErrorList([]);
    setIsSuccess(false);

    try {
      const response = await axios.post('http://localhost:5000/api/leads', formData);
      setIsSuccess(true);
      setResponseMessage(response.data.message);
    } catch (error) {
      setIsSuccess(false);
      if (error.response && error.response.data && error.response.data.details) {
        setErrorList(error.response.data.details);
      } else {
        setErrorList(['Failed to connect to the backend server.']);
      }
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2>Hotel Inquiry & Lead Form</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>Capture corporate bookings and guest inquiries.</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Guest / Company Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
            placeholder="e.g. John Smith"
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email Address:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
            placeholder="e.g. john@example.com"
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Message / Requirements:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px', height: '100px' }}
            placeholder="Details about booking, dates, or events..."
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Lead Status:</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <button type="submit" style={{ padding: '12px', background: '#007BFF', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' }}>
          Save Lead to Database
        </button>
      </form>

      {isSuccess && (
        <div style={{ marginTop: '20px', padding: '12px', background: '#d4edda', color: '#155724', borderRadius: '4px' }}>
          ✅ {responseMessage}
        </div>
      )}

      {errorList.length > 0 && (
        <div style={{ marginTop: '20px', padding: '12px', background: '#f8d7da', color: '#721c24', borderRadius: '4px' }}>
          ❌ <strong>Validation Errors:</strong>
          <ul style={{ margin: '5px 0 0 20px', padding: 0 }}>
            {errorList.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default LeadFormPage;
import React, { useState, useEffect } from 'react';
import './CertificateForm.css';

const CertificationForm = ({ fetchCertifications, editingCertification, setEditingCertification }) => {
  const [c_id, setCId] = useState('');
  const [c_name, setCName] = useState('');
  const [provider, setProvider] = useState('');
  const [duration, setDuration] = useState('');
  const [level, setLevel] = useState('');
  const [cost, setCost] = useState('');
  const [error, setError] = useState(null); // New state for error messages

  // Effect to load data when editing a certification
  useEffect(() => {
    setError(null); // Clear errors when starting edit or moving away from edit
    if (editingCertification) {
      setCId(String(editingCertification.c_id));
      setCName(editingCertification.c_name);
      setProvider(editingCertification.provider);
      setDuration(editingCertification.duration);
      setLevel(editingCertification.level);
      setCost(String(editingCertification.cost));
    } else {
      setCId('');
      setCName('');
      setProvider('');
      setDuration('');
      setLevel('');
      setCost('');
    }
  }, [editingCertification]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors

    // 💡 IMPORTANT: Parse c_id and cost to ensure they are sent as numbers
    const certificationData = { 
        c_id: parseInt(c_id),
        c_name, 
        provider, 
        duration, 
        level, 
        cost: parseFloat(cost) 
    };

    try {
      const isEditing = !!editingCertification;
      const method = isEditing ? 'PUT' : 'POST';
      const url = isEditing 
        ? `http://localhost:8080/certificationservice/${c_id}` 
        : 'http://localhost:8080/certificationservice';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certificationData),
      });

      if (!response.ok) {
        // Log detailed error and throw
        let errorMsg = `Server responded with status: ${response.status}.`;
        try {
            const errorBody = await response.json();
            errorMsg += ` Details: ${JSON.stringify(errorBody)}`;
        } catch (e) {
            // response body wasn't JSON
            errorMsg += ` Could not parse error body.`;
        }
        throw new Error(errorMsg);
      }

      // Success: Clear form and fetch updated list
      fetchCertifications();
      setEditingCertification(null);
      setCId('');
      setCName('');
      setProvider('');
      setDuration('');
      setLevel('');
      setCost('');
    } catch (error) {
      // Display the error to the user
      console.error('Error saving certification:', error);
      setError(`Failed to save certification. Please check the backend service. Error: ${error.message}`);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCertification ? 'Edit Certification' : 'Add Certification'}</h2>
      {/* Display error message */}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>} 
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={c_id}
          onChange={(e) => setCId(e.target.value)}
          placeholder="Certification ID"
          required
          disabled={!!editingCertification}
        />
        <input
          type="text"
          value={c_name}
          onChange={(e) => setCName(e.target.value)}
          placeholder="Certification Name"
          required
        />
        <input
          type="text"
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          placeholder="Provider"
          required
        />
        <input
          type="text"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Duration (e.g. 6 months)"
          required
        />
        <input
          type="text"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          placeholder="Level (Beginner/Advanced)"
          required
        />
        <input
          type="number"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          placeholder="Cost"
          required
        />
        <button type="submit">{editingCertification ? 'Update Certification' : 'Add Certification'}</button>
      </form>
    </div>
  );
};

export default CertificationForm;
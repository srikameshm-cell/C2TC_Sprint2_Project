import React, { useState, useEffect } from 'react';
import './App.css';
import CertificationForm from './components/CertificateForm';
import CertificationList from './components/CertificateList';

const App = () => {
  const [certifications, setCertifications] = useState([]);
  const [editingCertification, setEditingCertification] = useState(null);

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    try {
      const response = await fetch('http://localhost:8080/certificationservice');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setCertifications(data);
    } catch (error) {
      console.error('Error fetching certifications:', error);
      // You might want to set an app-level error state here for the user
    }
  };

  return (
    <div className="App">
      <h1>Certification Management System</h1>
      <CertificationForm
        fetchCertifications={fetchCertifications}
        editingCertification={editingCertification}
        setEditingCertification={setEditingCertification}
      />
      <CertificationList
        certifications={certifications}
        fetchCertifications={fetchCertifications}
        setEditingCertification={setEditingCertification}
      />
    </div>
  );
};

export default App;
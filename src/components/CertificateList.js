import React from 'react';
import './CertificateList.css';

const CertificationList = ({ certifications, fetchCertifications, setEditingCertification }) => {
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/certificationservice/${id}`, { method: 'DELETE' });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      fetchCertifications();
    } catch (error) {
      console.error('Error deleting certification:', error);
      alert(`Failed to delete certification. Please check console for details. Error: ${error.message}`);
    }
  };

  return (
    <div className="certification-list-container">
      <h2>Certification Records</h2>
      {certifications.length === 0 ? (
        <p className="no-data">No certifications available.</p>
      ) : (
        <div className="certification-grid">
          {certifications.map((cert) => (
            <div key={cert.c_id} className="certification-card">
              <div className="certification-details">
                <h3>{cert.c_name}</h3>
                <p><strong>ID:</strong> {cert.c_id}</p>
                <p><strong>Provider:</strong> {cert.provider}</p>
                <p><strong>Duration:</strong> {cert.duration}</p>
                <p><strong>Level:</strong> {cert.level}</p>
                <p><strong>Cost:</strong> ₹{cert.cost}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCertification(cert)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(cert.c_id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificationList;
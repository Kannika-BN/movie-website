// src/components/ErrorMessage.jsx
import React from 'react';

export default function ErrorMessage({ message }) {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '50px 0' }}>
      <div className="glass-panel" style={{ padding: '30px', display: 'inline-block', borderLeft: '4px solid #ff4d4d' }}>
        <h3 style={{ color: '#ff4d4d', marginBottom: '10px' }}>System Malfunction</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}

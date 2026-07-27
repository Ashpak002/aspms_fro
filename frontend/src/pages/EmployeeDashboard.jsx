import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const EmployeeDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', width: '100%' }}>
            <h1>Employee Workspace</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Hello, <strong>{user?.username}</strong>! Here are your daily tasks.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#4cd137', marginBottom: '0.5rem' }}>Order Processing</h3>
                    <p>Review and fulfill customer orders.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#4cd137', marginBottom: '0.5rem' }}>Inventory Check</h3>
                    <p>Verify stock levels and locate items.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#4cd137', marginBottom: '0.5rem' }}>Customer Support</h3>
                    <p>Respond to customer inquiries and issues.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#4cd137', marginBottom: '0.5rem' }}>Returns</h3>
                    <p>Process customer returns and refunds.</p>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;

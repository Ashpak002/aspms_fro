import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', width: '100%' }}>
            <h1>Admin Dashboard</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Welcome back, <strong>{user?.username}</strong>!
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>User Management</h3>
                    <p>Manage all users, roles, and system access.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>System Settings</h3>
                    <p>Configure global application parameters.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>Audit Logs</h3>
                    <p>Review system activity and security events.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>Reports</h3>
                    <p>Generate comprehensive system reports.</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

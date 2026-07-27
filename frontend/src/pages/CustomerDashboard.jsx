import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const CustomerDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', width: '100%' }}>
            <h1>My Garage</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Welcome back, <strong>{user?.username}</strong>!
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>Find Parts</h3>
                    <p>Search the catalog for automobile spare parts.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>My Orders</h3>
                    <p>Track your current orders and view history.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>Saved Vehicles</h3>
                    <p>Manage your saved vehicles for quick compatibility checks.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>Profile Settings</h3>
                    <p>Update your personal information and addresses.</p>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;

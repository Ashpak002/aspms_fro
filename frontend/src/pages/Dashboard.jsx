import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    // Helper function to check if user has a specific role
    const hasRole = (role) => {
        return user?.roles?.includes(role);
    };

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', width: '100%', margin: '0 auto', padding: '2rem' }}>
            <h1>Dashboard</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Welcome back, <strong>{user?.username}</strong>!
            </p>
            
            {hasRole('ROLE_ADMIN') && (
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ color: '#e94560', borderBottom: '1px solid #e94560', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Admin Functions</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>User Management</h3>
                            <p>Manage all users, roles, and system access.</p>
                        </div>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#e94560', marginBottom: '0.5rem' }}>System Settings</h3>
                            <p>Configure global application parameters.</p>
                        </div>
                    </div>
                </div>
            )}

            {hasRole('ROLE_CUSTOMER') && (
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ color: '#00a8ff', borderBottom: '1px solid #00a8ff', paddingBottom: '0.5rem', marginBottom: '1rem' }}>My Garage (Customer)</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>Find Parts</h3>
                            <p>Search the catalog for automobile spare parts.</p>
                        </div>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#00a8ff', marginBottom: '0.5rem' }}>My Orders</h3>
                            <p>Track your current orders and view history.</p>
                        </div>
                    </div>
                </div>
            )}

            {hasRole('ROLE_EMPLOYEE') && (
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ color: '#f39c12', borderBottom: '1px solid #f39c12', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Employee Portal</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#f39c12', marginBottom: '0.5rem' }}>Manage Orders</h3>
                            <p>Process and update customer orders.</p>
                        </div>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#f39c12', marginBottom: '0.5rem' }}>Inventory Control</h3>
                            <p>Update stock levels and manage catalog items.</p>
                        </div>
                    </div>
                </div>
            )}

            {hasRole('ROLE_SUPPLIER') && (
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ color: '#2ecc71', borderBottom: '1px solid #2ecc71', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Supplier Hub</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#2ecc71', marginBottom: '0.5rem' }}>Shipments</h3>
                            <p>Manage outgoing shipments to the warehouse.</p>
                        </div>
                        <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                            <h3 style={{ color: '#2ecc71', marginBottom: '0.5rem' }}>Invoices</h3>
                            <p>View and submit invoices for supplied parts.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;

import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const SupplierDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', width: '100%' }}>
            <h1>Supplier Portal</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Welcome, <strong>{user?.username}</strong>! Manage your supplies here.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left' }}>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#fbc531', marginBottom: '0.5rem' }}>Active Orders</h3>
                    <p>View and fulfill purchase orders from the warehouse.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#fbc531', marginBottom: '0.5rem' }}>Product Catalog</h3>
                    <p>Update your available spare parts catalog and pricing.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#fbc531', marginBottom: '0.5rem' }}>Invoices</h3>
                    <p>Manage and track your submitted invoices and payments.</p>
                </div>
                <div style={{ backgroundColor: '#1a1a2e', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ color: '#fbc531', marginBottom: '0.5rem' }}>Shipment Tracking</h3>
                    <p>Provide tracking details for dispatched orders.</p>
                </div>
            </div>
        </div>
    );
};

export default SupplierDashboard;

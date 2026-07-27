import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
    return (
        <div className="dashboard-container" style={{ maxWidth: '600px' }}>
            <h1 style={{ color: 'var(--error-color)', fontSize: '3rem', marginBottom: '1rem' }}>403</h1>
            <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Access Denied</h2>
            <p style={{ marginBottom: '2rem' }}>
                You do not have the required permissions to access this page. 
                Please contact an administrator if you believe this is an error.
            </p>
            <Link to="/" className="btn btn-login" style={{ display: 'inline-block' }}>
                Return to Home
            </Link>
        </div>
    );
};

export default Unauthorized;

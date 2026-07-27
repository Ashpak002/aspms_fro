import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        password: '',
        phoneNo: '',
        roleName: 'ROLE_CUSTOMER' // Default role
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { register, user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Redirect if already logged in
    useEffect(() => {
        if (user && user.roles && user.roles.length > 0) {
            redirectToDashboard(user.roles);
        }
    }, [user, navigate]);

    const redirectToDashboard = (roles) => {
        if (roles.includes('ROLE_ADMIN')) navigate('/admin');
        else if (roles.includes('ROLE_EMPLOYEE')) navigate('/employee');
        else if (roles.includes('ROLE_CUSTOMER')) navigate('/customer');
        else if (roles.includes('ROLE_SUPPLIER')) navigate('/supplier');
        else navigate('/');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await register(formData);
        
        if (!result.success) {
            // Handle validation errors (could be an object from the backend)
            if (typeof result.message === 'object') {
                const firstErrorKey = Object.keys(result.message)[0];
                setError(result.message[firstErrorKey]);
            } else {
                setError(result.message);
            }
        }
        setIsLoading(false);
    };

    return (
        <div className="auth-form-container" style={{ maxWidth: '500px' }}>
            <h2>Create an Account</h2>
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                        <label htmlFor="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                    </div>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                        <label htmlFor="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                    </div>
                </div>
                
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} minLength="8" required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="phoneNo">Phone Number</label>
                    <input type="text" id="phoneNo" name="phoneNo" value={formData.phoneNo} onChange={handleChange} placeholder="+1234567890" />
                </div>
                
                <div className="form-group">
                    <label htmlFor="roleName">Account Type</label>
                    <select id="roleName" name="roleName" value={formData.roleName} onChange={handleChange}>
                        <option value="ROLE_CUSTOMER">Customer</option>
                        <option value="ROLE_SUPPLIER">Supplier</option>
                        <option value="ROLE_EMPLOYEE">Employee</option>
                        {/* Exclude ADMIN from public registration usually, but keeping it for testing */}
                        <option value="ROLE_ADMIN">Admin</option>
                    </select>
                </div>

                <button type="submit" className="btn-submit" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>
            
            <div className="redirect-link">
                Already have an account? <Link to="/login">Login here</Link>
            </div>
        </div>
    );
};

export default Register;

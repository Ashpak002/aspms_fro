import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">ASMS Portal</Link>
            </div>
            <div className="navbar-menu">
                {user ? (
                    <>
                        <span className="navbar-user">Welcome, {user.username}</span>
                        <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-login">Login</Link>
                        <Link to="/register" className="btn btn-register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import SupplierDashboard from './pages/SupplierDashboard';
import Unauthorized from './pages/Unauthorized';

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <div className="app-container">
                    <Navbar />
                    <main className="main-content">
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<Navigate to="/login" replace />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/unauthorized" element={<Unauthorized />} />

                            {/* Protected Routes by Role */}
                            <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
                                <Route path="/admin" element={<AdminDashboard />} />
                            </Route>

                            <Route element={<ProtectedRoute allowedRoles={['ROLE_EMPLOYEE']} />}>
                                <Route path="/employee" element={<EmployeeDashboard />} />
                            </Route>

                            <Route element={<ProtectedRoute allowedRoles={['ROLE_CUSTOMER']} />}>
                                <Route path="/customer" element={<CustomerDashboard />} />
                            </Route>

                            <Route element={<ProtectedRoute allowedRoles={['ROLE_SUPPLIER']} />}>
                                <Route path="/supplier" element={<SupplierDashboard />} />
                            </Route>
                        </Routes>
                    </main>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;

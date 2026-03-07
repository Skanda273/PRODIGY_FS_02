import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import Profile from './pages/Profile';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Dashboard Routes mapped under Layout component */}
        <Route path="/dashboard" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/employees" element={<Layout><EmployeeList /></Layout>} />
        <Route path="/employees/add" element={<Layout><AddEmployee /></Layout>} />
        <Route path="/employees/edit/:id" element={<Layout><EditEmployee /></Layout>} />
        <Route path="/employees/:id" element={<Layout><Profile /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;

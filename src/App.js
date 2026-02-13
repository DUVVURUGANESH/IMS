import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import Navbar from './components/Common/Navbar';
import ProtectedRoute from './components/Common/ProtectedRoute';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import InventoryList from './components/Inventory/InventoryList';
import StockReceived from './components/StockReceived/StockReceived';
import IssueItem from './components/IssueItem/IssueItem';
import Analytics from './components/Analytics/Analytics';
import authService from './services/authService';

const Home = () => (
  <div className="home-container">
    <div className="text-center py-5">
      <h1 className="display-4 mb-4">Welcome to Lab Asset Manager</h1>
      <p className="lead">Engineering College Inventory Management System</p>
    </div>
  </div>
);

function App() {
  const isAuthenticated = authService.isAuthenticated();

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Navbar />}
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><InventoryList /></ProtectedRoute>} />
          <Route path="/stock-received" element={<ProtectedRoute><StockReceived /></ProtectedRoute>} />
          <Route path="/issue-item" element={<ProtectedRoute><IssueItem /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

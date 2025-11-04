import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import UserTable from '../components/UserTable';
import Pagination from '../components/Pagination';
import UserModal from '../components/UserModal';
import userService from '../services/userService';
import authService from '../services/authService';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [error, setError] = useState('');
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

  const fetchUsers = async (page) => {
    try {
      setLoading(true);
      const response = await userService.getUsers(page, 5);
      setUsers(response.data);
      setTotalPages(response.pages);
      setError('');
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(userId);
        fetchUsers(currentPage);
      } catch (err) {
        alert('Failed to delete user');
        console.error(err);
      }
    }
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setShowModal(true);
  };

  const handleSaveUser = async (userData) => {
    try {
      if (selectedUser) {
        await userService.updateUser(selectedUser._id, userData);
      } else {
        await userService.createUser(userData);
      }
      setShowModal(false);
      fetchUsers(currentPage);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save user');
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
      <Header />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>User Management</h2>
          {currentUser?.role === 'Admin' && (
            <button className="add-user-btn" onClick={handleAddUser}>
              + Add New User
            </button>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
              currentUser={currentUser}
            />
            
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>

      {showModal && (
        <UserModal
          user={selectedUser}
          onClose={() => setShowModal(false)}
          onSave={handleSaveUser}
        />
      )}
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { FiSettings, FiTrash2 } from 'react-icons/fi';
import '../styles/UserTable.css';

const UserTable = ({ users, onEdit, onDelete, currentUser }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Inactive':
        return 'status-inactive';
      case 'Suspended':
        return 'status-suspended';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Date Created</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>
                <div className="user-info">
                  <div className="user-avatar">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} />
                    ) : (
                      <span>{getInitials(user.name)}</span>
                    )}
                  </div>
                  <span className="user-name">{user.name}</span>
                </div>
              </td>
              <td>{user.dateOfBirth ? formatDate(user.dateOfBirth) : 'N/A'}</td>
              <td>{formatDate(user.createdAt)}</td>
              <td>{user.role}</td>
              <td>
                <span className={`status-badge ${getStatusClass(user.status)}`}>
                  {user.status}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="action-btn edit-btn"
                    onClick={() => onEdit(user)}
                    title="Edit"
                    disabled={currentUser?.role !== 'Admin'}
                  >
                    <FiSettings />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => onDelete(user._id)}
                    title="Delete"
                    disabled={currentUser?.role !== 'Admin'}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

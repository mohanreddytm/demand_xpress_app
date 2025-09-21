import React from 'react';

const ContactList = ({ contacts, onDelete, loading }) => {
  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      onDelete(id);
    }
  };

  if (contacts.length === 0) {
    return (
      <div className="no-contacts">
        <p>No contacts found. Add your first contact above!</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      <div className="contact-list-header">
        <span>Name</span>
        <span>Email</span>
        <span>Phone</span>
        <span>Actions</span>
      </div>
      
      {contacts.map((contact) => (
        <div key={contact.id} className="contact-item">
          <div className="contact-info">
            <span className="contact-name">{contact.name}</span>
            <span className="contact-email">{contact.email}</span>
            <span className="contact-phone">{contact.phone}</span>
          </div>
          <div className="contact-actions">
            <button
              className="delete-btn"
              onClick={() => handleDelete(contact.id, contact.name)}
              disabled={loading}
              title="Delete contact"
            >
              {loading ? '...' : '🗑️'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;

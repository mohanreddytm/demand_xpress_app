import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Pagination from './components/Pagination';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalContacts: 0,
    hasNext: false,
    hasPrev: false
  });

  // Fetch contacts with pagination
  const fetchContacts = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`/contacts?page=${page}&limit=10`);
      setContacts(response.data.contacts);
      setPagination(response.data.pagination);
    } catch (err) {
      setError('Failed to fetch contacts');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new contact
  const addContact = async (contactData) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const response = await axios.post('/contacts', contactData);
      setSuccess('Contact added successfully!');
      // Refresh the current page to show the new contact
      await fetchContacts(pagination.currentPage);
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to add contact';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await axios.delete(`/contacts/${id}`);
      setSuccess('Contact deleted successfully!');
      // Refresh the current page
      await fetchContacts(pagination.currentPage);
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to delete contact';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Handle page change
  const handlePageChange = (page) => {
    fetchContacts(page);
  };

  // Fetch contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Contact Book</h1>
        <p>Manage your contacts easily</p>
      </header>

      <main className="App-main">
        {/* Success/Error Messages */}
        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Contact Form */}
        <section className="form-section">
          <h2>Add New Contact</h2>
          <ContactForm onSubmit={addContact} loading={loading} />
        </section>

        {/* Contact List */}
        <section className="list-section">
          <h2>Your Contacts</h2>
          {loading && contacts.length === 0 ? (
            <div className="loading">Loading contacts...</div>
          ) : (
            <>
              <ContactList 
                contacts={contacts} 
                onDelete={deleteContact} 
                loading={loading}
              />
              {contacts.length > 0 && (
                <Pagination 
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import ContactList from './components/ContactList';

const App = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [userContacts, setUserContacts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const onChangeName = (event) => setName(event.target.value);
  const onChangeEmail = (event) => setEmail(event.target.value);
  const onChangePhone = (event) => setPhone(event.target.value);

  const validateEmail = (email) => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const getContactDetails = async (page = 1) => {
    setLoading(true);
    const response = await fetch(`http://localhost:5000/contacts?page=${page}&limit=10`);
    const data = await response.json();

    if (response.ok) {
      setUserContacts(data.contacts); 
      setTotalPages(data.totalPages); 
      setCurrentPage(data.currentPage); 
    } else {
      console.error('Failed to fetch contacts');
    }

    setLoading(false);
  };

  const onDeleteContactDetails = async (id) => {
    const url = `http://localhost:5000/delete/${id}`;
    const options = { method: 'DELETE' };

    try {
      const response = await fetch(url, options);

      if (response.ok) {
        setUserContacts((prevContacts) => prevContacts.filter(contact => contact._id !== id));
        console.log('Contact Deleted Successfully');
      } else {
        console.error('Failed to delete the contact');
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const onSubmitContactDetails = async (event) => {
    event.preventDefault();

    setEmailError('');
    setPhoneError('');
    setNameError('');

    if (name.length < 4) {
      setNameError('Please enter a valid name');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    if (!validatePhone(phone)) {
      setPhoneError('Please enter a valid 10-digit phone number');
      return;
    }

    const contactDetails = { name, email, phone };

    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactDetails),
    };

    const response = await fetch('http://localhost:5000/contacts', options);

    if (response.ok) {
      setName('');
      setEmail('');
      setPhone('');
      getContactDetails(currentPage); 
    } else {
      console.error('Failed to add contact');
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
    getContactDetails(pageNumber);
  };

  useEffect(() => {
    getContactDetails();
  }, []);

  return (
    <div className="contact-book-main-container">
      <div className="contact-book-container">
        <h1 className="main-heading">Contact Management</h1>
        <form className="contact-form" onSubmit={onSubmitContactDetails}>
          <h1 className="add-contact-heading">Add New Contact</h1>
          <div className="user-inputs-container">
            <label className="user-input-label">Name</label>
            <input
              type="text"
              className="user-input form-control"
              placeholder="Enter your name"
              value={name}
              onChange={onChangeName}
            />
            {nameError && <div className="error-message">* {nameError}</div>}
          </div>
          <div className="user-inputs-container">
            <label className="user-input-label">Email</label>
            <input
              type="text"
              className="user-input form-control"
              placeholder="Enter your Email"
              value={email}
              onChange={onChangeEmail}
            />
            {emailError && <div className="error-message">* {emailError}</div>}
          </div>
          <div className="user-inputs-container">
            <label className="user-input-label">Phone</label>
            <input
              type="text"
              className="user-input form-control"
              placeholder="Enter Your phone number"
              value={phone}
              onChange={onChangePhone}
            />
            {phoneError && <div className="error-message">* {phoneError}</div>}
          </div>
          <div className="button-container">
            <button className="add-contact-button" type="submit">Add Contact</button>
          </div>
        </form>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <ContactList userContacts={userContacts} onDeleteContactDetails={onDeleteContactDetails} />
        )}

        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

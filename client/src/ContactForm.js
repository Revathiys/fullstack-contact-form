import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '' // textarea will bind to this
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target; 
    setFormData((prev) => ({ ...prev, [name]: value })); // ✅ Updates correct field
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('http://localhost:5000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('✅ Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus(`❌ Error: ${data.message}`);
      }
    } catch (error) {
      setStatus('❌ Something went wrong. Please try again.');
      console.error('Error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        name="name" 
        placeholder="Name" 
        value={formData.name} 
        onChange={handleChange} 
      />

      <input 
        name="email" 
        placeholder="Email" 
        value={formData.email} 
        onChange={handleChange} 
      />

      <textarea
        name="message" // ✅ must match state key
        placeholder="Message"
        value={formData.message} // ✅ controlled input
        onChange={handleChange} // ✅ updates value
      ></textarea>

      <button type="submit">Send</button>
      <p>{status}</p>
    </form>
  );
}

export default ContactForm;

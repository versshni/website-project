import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    message: '',
    requestType: 'Contact Us', 
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneRegex = /^[0-9]{10}$/;
    const newErrors = {};

    if (formData.name.trim() === '') {
      newErrors.name = 'Name is required.';
    }

    
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits.';
    }

    
    if (formData.address.trim() === '') {
      newErrors.address = 'Delivery address is required.';
    }

    
    if (formData.requestType === 'Door Delivery' && formData.message.trim() === '') {
      newErrors.message = 'Please provide any special delivery instructions.';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save form data to localStorage (or send to a backend API)
    localStorage.setItem('contactData', JSON.stringify(formData));
    alert('Your request has been submitted successfully!');
    setFormData({ name: '', phone: '', address: '', message: '', requestType: 'Contact Us' }); // Clear the form
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Reset error for that field
  };

  return (
    <div className="container">
      <h2 className="text-center my-4">Contact Us / Door Delivery Request</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        {/* Name */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Your Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <div className="text-danger">{errors.name}</div>}
        </div>

        {/* Phone Number */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Your Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && <div className="text-danger">{errors.phone}</div>}
        </div>

        {/* Address */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Delivery Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          {errors.address && <div className="text-danger">{errors.address}</div>}
        </div>

        {/* Request Type */}
        <div className="mb-3">
          <label htmlFor="requestType" className="form-label">Request Type</label>
          <select
            name="requestType"
            className="form-select"
            value={formData.requestType}
            onChange={handleChange}
          >
            <option value="Contact Us">Contact Us</option>
            <option value="Door Delivery">Door Delivery</option>
          </select>
        </div>

        {/* Message (optional for Contact Us, required for Door Delivery) */}
        {formData.requestType === 'Door Delivery' && (
          <div className="mb-3">
            <textarea
              className="form-control"
              placeholder="Message / Special Delivery Instructions"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />
            {errors.message && <div className="text-danger">{errors.message}</div>}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100">Submit Request</button>
      </form>
    </div>
  );
}

export default ContactForm;

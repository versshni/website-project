import { useState } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/images/keyboard.jpg'; // Add your background image here

function ForgotPassword() {
  const [formData, setFormData] = useState({
    username: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear error when typing
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    const usernameRegex = /^[a-zA-Z0-9]{3,}$/; // Username must be at least 3 characters, only letters/numbers
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/; // Password: 6+ chars, 1 letter, 1 number, 1 special
    const newErrors = {};

    // Validate username
    if (!usernameRegex.test(formData.username)) {
      newErrors.username = 'Username must be at least 3 characters and contain only letters and numbers.';
    }

    // Validate new password
    if (!passwordRegex.test(formData.newPassword)) {
      newErrors.newPassword = 'New password must be at least 6 characters, including a letter, a number, and a special character.';
    }

    // Validate confirm password
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Check Local Storage for user data
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser && savedUser.username === formData.username) {
      // Update the password in localStorage
      savedUser.password = formData.newPassword;
      localStorage.setItem('user', JSON.stringify(savedUser));
      alert('Password has been reset successfully!');
      // Optionally, redirect to the login page
    } else {
      alert('User not found or incorrect username.');
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div className="d-flex justify-content-center align-items-center" style={{ flex: 1 }}>
        <div className="bg-white p-5 rounded shadow-sm" style={{ maxWidth: '400px', width: '100%', opacity: 0.9 }}>
          <h2 className="text-center mb-4">Forgot Password</h2>
          <form onSubmit={handleForgotPassword}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              {errors.username && <div className="text-danger">{errors.username}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="New Password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
              />
              {errors.newPassword && <div className="text-danger">{errors.newPassword}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword}</div>}
            </div>

            <button
              type="submit"
              className="btn"
              style={{ backgroundColor: '#800080', color: 'white', width: '100%' }}
            >
              Reset Password
            </button>
          </form>

          <div className="text-center mt-3">
            <Link to="/login" className="text-primary">Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

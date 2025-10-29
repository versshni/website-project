import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/images/keyboard.jpg'; // Add your background image here

function SignUp() {
  const [user, setUser] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  // UseEffect to check if user data exists in localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) {
      setUser(savedUser); // Set the saved data from localStorage to form
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Email regex
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/; // Password regex
    const usernameRegex = /^[a-zA-Z0-9]{3,}$/; // Username regex

    const newErrors = {};

    // Validate username
    if (!usernameRegex.test(user.username)) {
      newErrors.username = 'Username must be at least 3 characters and contain only letters and numbers.';
    }

    // Validate email
    if (!emailRegex.test(user.email)) {
      newErrors.email = 'Invalid Email Format (e.g., example@example.com)';
    }

    // Validate password
    if (!passwordRegex.test(user.password)) {
      newErrors.password = 'Password must be at least 6 characters, include at least one letter, one number, and one special character.';
    }

    // Validate confirm password
    if (user.password !== user.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    // If errors exist, return and show them
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save user data to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    alert('Sign Up Successful!');
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Reset error when user changes the input
  };

  return (
    <div
      className="container-fluid"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '100vh', // Set minHeight to 100vh
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div className="d-flex justify-content-center align-items-center" style={{ flex: 1 }}>
        <div className="bg-white p-5 rounded shadow-sm" style={{ maxWidth: '400px', width: '100%', opacity: 0.9 }}>
          <h2 className="text-center mb-4">Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                name="username"
                value={user.username}
                onChange={handleChange}
                required
              />
              {errors.username && <div className="text-danger">{errors.username}</div>}
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                name="email"
                value={user.email}
                onChange={handleChange}
                required
              />
              {errors.email && <div className="text-danger">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                name="password"
                value={user.password}
                onChange={handleChange}
                required
              />
              {errors.password && <div className="text-danger">{errors.password}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={user.confirmPassword}
                onChange={handleChange}
                required
              />
              {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword}</div>}
            </div>

            <button type="submit" className="btn btn-primary w-100">Sign Up</button>
          </form>
          <p className="text-center mt-3">
            Already have an account?{' '}
            <Link to="/login" className="text-primary">Login here</Link>
          </p>
        </div>
      </div>
      
    </div>
  );
}

export default SignUp;

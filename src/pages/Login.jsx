import { useState } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/images/keyboard.jpg'; // Add your background image here

function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear error when typing
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const usernameRegex = /^[a-zA-Z0-9]{3,}$/; // Username must be at least 3 characters, only letters/numbers
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/; // Password: 6+ chars, 1 letter, 1 number, 1 special

    const newErrors = {};

    // Validate username
    if (!usernameRegex.test(credentials.username)) {
      newErrors.username = 'Username must be at least 3 characters and contain only letters and numbers.';
    }

    // Validate password
    if (!passwordRegex.test(credentials.password)) {
      newErrors.password = 'Password must be at least 6 characters, including a letter, a number, and a special character.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Check Local Storage for user data
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser && savedUser.username === credentials.username && savedUser.password === credentials.password) {
      localStorage.setItem('loggedIn', true);  // Save logged in status in localStorage
      alert('Login Successful!');
      // Redirect or navigate to the dashboard here
    } else {
      alert('Invalid Username or Password');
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
          <h2 className="text-center mb-4">Login</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
              />
              {errors.username && <div className="text-danger">{errors.username}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
              />
              {errors.password && <div className="text-danger">{errors.password}</div>}
            </div>

            <div className="mb-3 text-end">
              <Link to="/forgot-password" className="text-decoration-none text-primary">Forgot Password?</Link>
            </div>

            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>

          <p className="text-center mt-3">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

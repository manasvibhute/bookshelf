import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const AuthPage = ({ onLogin }) => {
  const { type } = useParams(); // 'login' or 'signup'
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({}); // track if field has been touched

  const toggleAuth = () => {
    if (type === 'login') navigate('/auth/signup');
    else navigate('/auth/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fields = type === 'signup' ? { name, email, password } : { email, password };

    // Mark all fields as touched
    setTouched(Object.keys(fields).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    // Check if all fields are filled
    const allFilled = Object.values(fields).every((val) => val.trim() !== '');
    if (!allFilled) return;

    try {
      const endpoint = type === 'signup' ? '/api/auth/register' : '/api/auth/login';
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });

      const data = await response.json();
      console.log(data);

      if (data.user) {
        // Save auth info consistently
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user)); // 👈 use "user"

        if (onLogin) onLogin(data.user);
        navigate(type === 'login' ? '/dashboard' : '/auth/login');
      }
      else {
        alert(data.msg || data.error || `${type} failed`);
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  const getInputClass = (fieldValue, fieldName) => {
    if (!touched[fieldName]) return 'border-gray-300';
    return fieldValue.trim() === '' ? 'border-red-500' : 'border-green-500';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-8">
      <div className="rounded-2xl p-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 shadow-2xl">
        <div className="bg-white rounded-2xl p-10 w-full max-w-md flex flex-col items-center">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">
            {type === 'login' ? 'Login' : 'Sign Up'}
          </h2>

          <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
            {type === 'signup' && (
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched({ ...touched, name: true })}
                className={`border ${getInputClass(name, 'name')} rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched({ ...touched, email: true })}
              className={`border ${getInputClass(email, 'email')} rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched({ ...touched, password: true })}
              className={`border ${getInputClass(password, 'password')} rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-300 w-full"
            >
              {type === 'login' ? 'Login' : 'Sign Up'}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-500">
            {type === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              className="text-purple-600 hover:underline font-semibold"
              onClick={toggleAuth}
            >
              {type === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

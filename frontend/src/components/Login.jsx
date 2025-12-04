import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Temporary: replace with your Postgres backend URL
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      console.log(data);
      if (data.user) {
        // Save user + token consistently
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user)); // 👈 use "user"

        onLogin && onLogin(data.user);
        navigate('/dashboard');
      }
      else {
        alert(data.msg || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-8">
      <div className="rounded-2xl p-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 shadow-2xl">
        <div className="bg-white rounded-2xl p-10 w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">Login</h2>
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-300"
            >
              Login
            </button>
          </form>
          <p className="mt-6 text-center text-gray-500">
            Don't have an account?{' '}
            <span className="text-purple-600 hover:underline cursor-pointer">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

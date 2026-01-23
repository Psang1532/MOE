// src/pages/public/LoginPage.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

/**
 * Login Page Component
 */
const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'student' | 'teacher' | 'moderator'>('student');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle login
   */
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      // Simulate login
      setIsLoading(true);
      
      setTimeout(() => {
        setIsLoading(false);
        
        // Navigate based on user type
        if (userType === 'student') {
          navigate('/student/dashboard');
        } else if (userType === 'teacher') {
          navigate('/teacher/dashboard');
        } else {
          navigate('/moderator/dashboard');
        }
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      
      {/* Back to Home Link */}
      <div className="absolute top-4 left-4">
        <Button 
          variant="ghost" 
          size="small"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </Button>
      </div>

      {/* Login Card */}
      <Card variant="elevated" className="w-full max-w-md">
        <Card.Body>
          
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-900 rounded-lg mb-4">
              <span className="text-white text-3xl">🏛️</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Portal Login
            </h1>
            <p className="text-gray-600">
              Ministry of Education - CBC Idea Bank
            </p>
          </div>

          {/* User Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Login as:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setUserType('student')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${userType === 'student'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setUserType('teacher')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${userType === 'teacher'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                Teacher
              </button>
              <button
                type="button"
                onClick={() => setUserType('moderator')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${userType === 'moderator'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                Moderator
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className={`
                  w-full px-4 py-2 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.email ? 'border-red-500' : 'border-gray-300'}
                `}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`
                  w-full px-4 py-2 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.password ? 'border-red-500' : 'border-gray-300'}
                `}
              />
              {errors.password && (
                <p className="text-red-600 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm text-gray-700">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <Button 
              type="submit"
              variant="primary" 
              size="large"
              fullWidth
              loading={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login to Portal'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm font-medium text-blue-900 mb-2">
              🔑 Demo Credentials:
            </p>
            <p className="text-xs text-blue-800">
              Email: demo@student.ke<br/>
              Password: demo123<br/>
              <span className="text-blue-600">(Any email/password works for demo)</span>
            </p>
          </div>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Register as Student
              </button>
            </p>
          </div>

        </Card.Body>
      </Card>
    </div>
  );
};

export default LoginPage;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

/**
 * Signup Page Component
 * Student registration
 */
const SignupPage: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    admissionNumber: '',
    school: '',
    county: '',
    grade: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Update field
   */
  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  /**
   * Validate form
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.admissionNumber.trim()) {
      newErrors.admissionNumber = 'Admission number is required';
    }

    if (!formData.school.trim()) {
      newErrors.school = 'School name is required';
    }

    if (!formData.county) {
      newErrors.county = 'County is required';
    }

    if (!formData.grade) {
      newErrors.grade = 'Grade is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle signup
   */
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      setIsLoading(true);

      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        alert('Registration successful! You can now login.');
        navigate('/login');
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      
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

      {/* Signup Card */}
      <Card variant="elevated" className="w-full max-w-2xl">
        <Card.Body>
          
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-700 rounded-lg mb-4">
              <span className="text-white text-3xl">🎓</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Student Registration
            </h1>
            <p className="text-gray-600">
              Join the CBC Idea Bank Platform
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            
            <div className="grid md:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="John Doe Kamau"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.name ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="john.doe@student.ke"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.email ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Admission Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Admission Number *
                </label>
                <input
                  type="text"
                  value={formData.admissionNumber}
                  onChange={(e) => updateField('admissionNumber', e.target.value)}
                  placeholder="MOE/S/12345"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.admissionNumber ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.admissionNumber && (
                  <p className="text-red-600 text-sm mt-1">{errors.admissionNumber}</p>
                )}
              </div>

              {/* School Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  School Name *
                </label>
                <input
                  type="text"
                  value={formData.school}
                  onChange={(e) => updateField('school', e.target.value)}
                  placeholder="ABC Secondary School"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.school ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.school && (
                  <p className="text-red-600 text-sm mt-1">{errors.school}</p>
                )}
              </div>

              {/* County */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  County *
                </label>
                <select
                  value={formData.county}
                  onChange={(e) => updateField('county', e.target.value)}
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.county ? 'border-red-500' : 'border-gray-300'}
                  `}
                >
                  <option value="">Select County</option>
                  <option value="Nairobi">Nairobi</option>
                  <option value="Mombasa">Mombasa</option>
                  <option value="Kisumu">Kisumu</option>
                  <option value="Nakuru">Nakuru</option>
                  <option value="Kiambu">Kiambu</option>
                  <option value="Machakos">Machakos</option>
                  <option value="Kajiado">Kajiado</option>
                  <option value="Uasin Gishu">Uasin Gishu</option>
                </select>
                {errors.county && (
                  <p className="text-red-600 text-sm mt-1">{errors.county}</p>
                )}
              </div>

              {/* Grade */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Grade *
                </label>
                <select
                  value={formData.grade}
                  onChange={(e) => updateField('grade', e.target.value)}
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.grade ? 'border-red-500' : 'border-gray-300'}
                  `}
                >
                  <option value="">Select Grade</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
                {errors.grade && (
                  <p className="text-red-600 text-sm mt-1">{errors.grade}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="At least 6 characters"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.password ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.password && (
                  <p className="text-red-600 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Re-enter password"
                  className={`
                    w-full px-4 py-2 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
                {errors.confirmPassword && (
                  <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" required />
              <p className="text-sm text-gray-700">
                I agree to the{' '}
                <a href="#" className="text-green-600 hover:text-green-700">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-green-600 hover:text-green-700">
                  Privacy Policy
                </a>
              </p>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit"
              variant="success" 
              size="large"
              fullWidth
              loading={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Register Account'}
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-green-600 hover:text-green-700 font-medium"
              >
                Login here
              </button>
            </p>
          </div>

        </Card.Body>
      </Card>
    </div>
  );
};

export default SignupPage;
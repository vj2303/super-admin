'use client'
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';

const AuthSection = () => {
  const [email, setEmail] = useState('markcuban@gmail.com');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isChecked, setIsChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace to go to previous input
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleAuthenticate = () => {
    setError('');
    setLoading(true);
    const code = otp.join('');

    // Simulate async auth call
    setTimeout(() => {
      const validEmail = email.trim().toLowerCase() === 'markcuban@gmail.com';
      const validOtp = code === '123456';

      if (isChecked && validEmail && validOtp) {
        try {
          if (typeof window !== 'undefined') {
            localStorage.setItem('dummy_auth', 'true');
          }
        } catch {}
        router.push('/dashboard');
      } else {
        setError('Invalid credentials. Use email: markcuban@gmail.com and OTP: 123456.');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative">
      {/* Background with blur effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-red-200 to-orange-200">
        <div className="absolute inset-0 backdrop-blur-sm"></div>
      </div>
      
      {/* Auth Modal */}
      <div className="relative z-20 bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4">
        {/* Close button */}
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
        
        {/* Modal Content */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Authenticate to view event
            </h2>
            <p className="text-gray-600 text-sm">
              Enter your email or phone number on which you have received the invite to authenticate
            </p>
          </div>
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone number or Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-transparent outline-none transition-colors"
              placeholder="Enter your email"
            />
          </div>
          
          {/* OTP Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OTP
            </label>
            <div className="flex space-x-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-transparent outline-none text-lg font-semibold"
                  maxLength={1}
                />
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2">
              {error}
            </div>
          )}
          
          {/* Terms and Privacy */}
          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mt-1 w-4 h-4 text-red-400 border-gray-300 rounded focus:ring-red-400"
            />
            <label htmlFor="terms" className="text-sm text-gray-600">
              By authenticating, you agree to the{' '}
              <a href="#" className="text-red-400 hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-red-400 hover:underline">Privacy Policy</a>.
            </label>
          </div>
          
          {/* Authenticate Button */}
          <button 
            onClick={handleAuthenticate}
            className="w-full bg-red-400 text-white font-semibold py-3 rounded-lg hover:bg-red-500 transition-colors disabled:opacity-50"
            disabled={loading || !isChecked || !email || otp.some(digit => !digit)}
          >
            {loading ? 'Authenticating...' : 'Authenticate'}
          </button>
          
          {/* Sign Up Link */}
          <div className="text-center text-sm">
            <span className="text-gray-600">Don&apos;t have an account? </span>
            <a href="#" className="text-red-400 hover:underline">Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthSection;
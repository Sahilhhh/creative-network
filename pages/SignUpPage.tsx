
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HERO_IMAGES } from '../constants';
import { EyeIcon, EyeOffIcon } from '../components/icons/Icons';
import { useAuth } from '../context/AuthContext';


const InputField: React.FC<{ label: string; type?: string; placeholder?: string; name: string; hasIcon?: boolean }> = ({ label, type = 'text', placeholder, name, hasIcon }) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isPassword = type === 'password';

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    }
    
    return (
        <div>
            <label htmlFor={name} className="text-sm font-medium text-gray-400">{label}</label>
            <div className="relative mt-1">
                <input 
                    type={isPassword ? (isPasswordVisible ? 'text' : 'password') : type} 
                    name={name} 
                    id={name}
                    placeholder={placeholder || `Enter Your ${label}`}
                    className="w-full bg-gray-800 border border-gray-700 rounded-md py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                {isPassword && (
                    <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400">
                        {isPasswordVisible ? <EyeOffIcon/> : <EyeIcon />}
                    </button>
                )}
            </div>
        </div>
    );
};


const SignUpPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would have validation and an API call here.
    login();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative h-48">
        <div className="absolute inset-0 grid grid-cols-5 gap-1 opacity-40 blur-[1px]">
          {HERO_IMAGES.slice(0, 10).map((src, i) => (
            <img key={i} src={src} alt="" className="w-full h-full object-cover"/>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
        <div className="relative p-4 z-10">
          <h1 className="text-2xl font-bold">Sign up</h1>
          <p className="text-sm text-gray-400">
            If you already have an account registered<br/>
            You can <Link to="/login" className="text-yellow-500 font-semibold">Login here!</Link>
          </p>
        </div>
      </div>
      
      <form className="p-4 space-y-5" onSubmit={handleSignUp}>
        <InputField name="firstName" label="First Name" />
        <InputField name="lastName" label="Last Name" />
        <InputField name="email" label="Email" type="email" />
        <InputField name="password" label="Password" type="password" />
        <InputField name="confirmPassword" label="Confirm Password" type="password" />
        <InputField name="phone" label="Phone Number" type="tel" />
        <InputField name="otp" label="OTP" />

        <div className="text-xs text-gray-500">
            I agree with <a href="#" className="text-yellow-500">Terms of Use and Privacy Policy</a>
        </div>
        
        <button type="submit" className="w-full bg-yellow-500 text-black font-bold py-3 rounded-md hover:bg-yellow-400 transition-colors">
          Create My Account
        </button>
      </form>
    </div>
  );
};

export default SignUpPage;

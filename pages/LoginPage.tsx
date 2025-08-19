
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EyeIcon, EyeOffIcon } from '../components/icons/Icons';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-yellow-500 uppercase">tcn</h1>
            <h2 className="text-2xl font-bold mt-4">Login</h2>
            <p className="text-gray-400 mt-2">Welcome back to The Creative Network.</p>
        </div>
        
        <form className="space-y-6" onSubmit={handleLogin}>
            <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-400">Email</label>
                <input 
                    type="email" 
                    name="email" 
                    id="email"
                    defaultValue="user@creative.net"
                    className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-md py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
            </div>

            <div>
                 <label htmlFor="password" className="text-sm font-medium text-gray-400">Password</label>
                <div className="relative mt-1">
                    <input 
                        type={isPasswordVisible ? 'text' : 'password'} 
                        name="password" 
                        id="password"
                        defaultValue="password"
                        className="w-full bg-gray-800 border border-gray-700 rounded-md py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                    <button type="button" onClick={() => setIsPasswordVisible(!isPasswordVisible)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400">
                        {isPasswordVisible ? <EyeOffIcon/> : <EyeIcon />}
                    </button>
                </div>
            </div>
          
            <button type="submit" className="w-full bg-yellow-500 text-black font-bold py-3 rounded-md hover:bg-yellow-400 transition-colors">
                Login
            </button>
        </form>

        <div className="text-center mt-6">
            <p className="text-sm text-gray-400">
                Don't have an account? <Link to="/signup" className="text-yellow-500 font-semibold">Sign Up</Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

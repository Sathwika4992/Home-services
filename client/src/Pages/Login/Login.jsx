import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; 


const Login = () => {
    
    const navigate = useNavigate();

    const handleLogin = () => {
        // You can add validation or authentication here
        navigate('/');
    };
    return (
        <div className="login-container">
            <h2 className="login-title">Login</h2>

            <div className="form-floating mb-3">
                <input 
                    type="email" 
                    className="form-control" 
                    id="email" 
                    placeholder="name@example.com"
                />
                <label htmlFor="email">Email address</label>
            </div>

            <div className="form-floating mb-4">
                <input 
                    type="password" 
                    className="form-control" 
                    id="password" 
                    placeholder="Password"
                />
                <label htmlFor="password">Password</label>
            </div>

            <button  onClick={handleLogin} id="loginButton" className="login-btn">Login</button>
        </div>
    );
};

export default Login;  
import React from 'react';
import './Register.css'; 

const Register = () => {
    return (
        <div className="register-container">
            <h2 className="register-title">Register</h2>
            <div className="form-floating mb-3">
                <input type="text" className="form-control" id="name" placeholder="Enter your name" />
                <label htmlFor="name">Name</label>
            </div>

            <div className="form-floating mb-3">
                <input type="email" className="form-control" id="email" placeholder="Enter your email" />
                <label htmlFor="email">Email Address</label>
            </div>

            <div className="form-floating mb-4">
                <input type="password" className="form-control" id="password" placeholder="Enter your password" />
                <label htmlFor="password">Password</label>
            </div>

            <button  className="register-btn">Register</button>
        </div>
    );
};

export default Register;
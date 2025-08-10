import React from "react";
import logo from "../../assets/images/homeease-logo.svg";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <Link to="/">
                    <img src={logo} alt="HomeEase Logo" className="navbar-logo" />
                </Link>

                <form className="d-flex mx-auto navbar-search" role="search">
                    <input
                        className="form-control me-2"
                        type="search"
                        placeholder="Search services..."
                        aria-label="Search"
                    />
                    <button className="btn btn-outline-success" type="submit">Search</button>
                </form>

                <div className="navbar-nav d-flex flex-row gap-3 align-items-center">
                    <Link className="nav-link" to="/">Home</Link>
                    <Link className="nav-link" to="/about">About Us</Link>
                    <Link className="nav-link" to="/services">Our Services</Link>
                </div>

                <div className="auth-links d-flex gap-2 ms-3">
                    <Link className="nav-link" to="/login">Login</Link>
                    <span className="divider">/</span>
                    <Link className="nav-link" to="/register">Register</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

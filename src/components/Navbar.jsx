import React from 'react'
// import { formatNumber } from '../assets/utils/formatNumber'
import { Link } from 'react-router-dom';
const Navbar = () => {
    // const total = 25000;
    const token = false;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                    <Link to="/" className="navbar-brand me-3" href="#">Pizzería Mamma Mia!</Link> 
                    <ul className="navbar-nav flex-row"> 
                        <li className="nav-item me-1"> 
                            <Link to='/' className="btn btn-outline-light btn-sm d-flex align-items-center">
                                🍕Home
                            </Link>
                        </li>
                        {token ? (
                            <>
                                <li className="nav-item me-1">
                                    <Link to='/profile' className="btn btn-outline-light btn-sm d-flex align-items-center">
                                        🔓Profile
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <button className="btn btn-outline-light btn-sm d-flex align-items-center">
                                        🔒Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item me-1">
                                    <Link to='/login' className="btn btn-outline-light btn-sm d-flex align-items-center">
                                        🔐Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link to='/register' className="btn btn-outline-light btn-sm d-flex align-items-center">
                                        🔐Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>

        
                <div className="navbar-text ms-auto"> 
                    <Link to='/cart' className="btn btn-info btn-sm total-btn"> 
                        🛒 Total: xxx
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar
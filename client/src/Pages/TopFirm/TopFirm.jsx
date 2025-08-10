import React from 'react';
import './TopFirm.css';
import { images } from './TopFirmImage.js';
import { useNavigate } from 'react-router-dom';


const TopFirm = () => {
    
    const navigate = useNavigate(); // initialize navigation

    const handleBookNow = (id) => {
        navigate(`/booking/${id}`); // ✅ pass ID to route
    };

    return (
        <>
        <div className='top-firm container'>
            <h1>Top Services</h1>
            <div className='row'>
                {images.map((item) => (
                    <div className='card-div col-md-4' key={item.id}>
                        <div className='card-box' style={{ backgroundImage: `url(${item.image})` }}>
                            <div className="card-content">

                                <h2>{item.des}</h2>
                                <p>{item.para}</p>
                            </div>
                            <button onClick={() => handleBookNow(item.id)}>Book now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        </>
        
        
    );
};

export default TopFirm;

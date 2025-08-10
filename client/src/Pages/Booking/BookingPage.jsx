import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { images } from '../../Pages/TopFirm/TopFirmImage.js' // adjust path

const BookingPage = () => {
  const { serviceId } = useParams();
  const selectedService = images.find(item => item.id === serviceId);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can send data to backend here
    alert(`Booking Confirmed!\n\nService: ${selectedService.des}\nName: ${formData.name}\nDate: ${formData.date}`);

    // Optionally reset form or navigate
    setFormData({ name: '', phone: '', date: '' });
  };

  if (!selectedService) {
    return <h2>Service not found</h2>;
  }

  return (
    <div className="booking-page" style={{ padding: '20px' }}>
      <h1>Book: {selectedService.des}</h1>
      <img 
        src={selectedService.image} 
        alt={selectedService.des} 
        style={{ width: '300px', borderRadius: '10px', marginBottom: '20px' }} 
      />
      <p>{selectedService.para}</p>

      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Name:</label><br />
          <input 
            type="text" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Phone Number:</label><br />
          <input 
            type="tel" 
            name="phone" 
            value={formData.phone}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Date:</label><br />
          <input 
            type="date" 
            name="date" 
            value={formData.date}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <button type="submit" style={{
          backgroundColor: '#007bff',
          color: '#fff',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px'
        }}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingPage;

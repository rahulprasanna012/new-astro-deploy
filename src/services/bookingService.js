const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const createBooking = async (bookingData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to create booking');
    }

    return result;
  } catch (error) {
    console.error('Booking creation failed:', error);
    throw error;
  }
};

export const getBookingById = async (bookingId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch booking:', error);
    throw error;
  }
};
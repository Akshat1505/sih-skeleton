"use client";
import { useState, useEffect } from "react";
import { Calendar, Clock, User, MapPin, Phone, Star } from "lucide-react";

interface BookingTabProps {
  user: any;
}

export default function BookingTab({ user }: BookingTabProps) {
  const [therapists, setTherapists] = useState([]);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = async () => {
    try {
      const response = await fetch('/api/therapists');
      const data = await response.json();
      setTherapists(data);
    } catch (error) {
      console.error('Error fetching therapists:', error);
    }
  };

  const handleBooking = async () => {
    if (!selectedTherapist || !selectedDate || !selectedTime) {
      alert('Please select therapist, date, and time');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          therapistId: selectedTherapist.id,
          appointmentDate: new Date(`${selectedDate} ${selectedTime}`),
        }),
      });

      if (response.ok) {
        alert('Appointment booked successfully!');
        setSelectedTherapist(null);
        setSelectedDate('');
        setSelectedTime('');
      } else {
        alert('Error booking appointment. Please try again.');
      }
    } catch (error) {
      alert('Error booking appointment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
  ];

  return (
    <div className="space-y-8">
      {/* Current Bookings */}
      {user.bookings && user.bookings.length > 0 && (
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Your Upcoming Appointments</h3>
          <div className="space-y-4">
            {user.bookings.map((booking: any) => (
              <div key={booking.id} className="p-6 border border-gray-200 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Dr. {booking.therapist?.name || 'TBD'}
                      </h4>
                      <p className="text-gray-600">{booking.therapist?.specialization}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(booking.appointmentDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(booking.appointmentDate).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    booking.status === 'CONFIRMED' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Book New Appointment */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Book New Appointment</h3>
        
        {/* Therapist Selection */}
        <div className="mb-8">
          <h4 className="font-semibold text-gray-900 mb-4">Choose a Therapist</h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {therapists.map((therapist: any) => (
              <div
                key={therapist.id}
                onClick={() => setSelectedTherapist(therapist)}
                className={`p-6 border rounded-2xl cursor-pointer transition-all duration-200 ${
                  selectedTherapist?.id === therapist.id
                    ? 'border-blue-500 bg-blue-50 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-gray-900">{therapist.name}</h5>
                    <p className="text-gray-600 text-sm">{therapist.specialization}</p>
                    <p className="text-gray-500 text-sm mt-1">{therapist.experience} years experience</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-600">{therapist.rating || 4.8}</span>
                      </div>
                      <span className="text-gray-300">•</span>
                      <span className="text-sm text-gray-600">₹{therapist.sessionFee}/session</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Date and Time Selection */}
        {selectedTherapist && (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Select Date</h4>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full md:w-auto px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Select Time</h4>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-xl border font-medium transition-all duration-200 ${
                      selectedTime === time
                        ? 'border-blue-500 bg-blue-500 text-white'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleBooking}
              disabled={isLoading || !selectedDate || !selectedTime}
              className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 ${
                isLoading || !selectedDate || !selectedTime
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? 'Booking...' : 'Book Appointment'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

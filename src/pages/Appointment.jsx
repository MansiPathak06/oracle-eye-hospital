import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

const AppointmentPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const timeSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
        '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'
    ];

    const services = [
        'Cataract Surgery',
        'Glaucoma Treatment',
        'Retinal Services',
        'Pediatric Eye Care',
        'Corneal Services',
        'General Eye Checkup',
        'LASIK Consultation',
        'Emergency Eye Care'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Remove the old handleSubmit - FormSubmit will handle it directly
    const handleSubmit = (e) => {
        // Let FormSubmit handle the form submission
        // Form will redirect automatically after submission
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-2xl w-full">
                    <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Appointment Booked!</h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Thank you for booking your appointment with Oracle Eye Care.
                        We'll contact you shortly to confirm your booking.
                    </p>
                    <div className="bg-gradient-to-r from-pink-600 via-pink-700 to-purple-700 text-white rounded-2xl p-6">
                        <p className="text-lg font-semibold">Appointment Details:</p>
                        <p className="mt-2">Date: {formData.date}</p>
                        <p>Time: {formData.time}</p>
                        <p>Service: {formData.service}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className='bg-gradient-to-r from-pink-600 via-pink-700 to-purple-700 h-80 flex justify-center items-center mb-0'>
                <div className='flex justify-center items-center flex-col text-white text-center px-4'>
                    <h1 className='text-4xl lg:text-6xl md:text-5xl font-bold mb-8 uppercase'>Book Your Appointment</h1>
                    <p className="text-xl italic mb-4 font-light max-w-2xl">
                        If you Have Any Questions We are Here!!
                    </p>
                    <div className='flex justify-center items-center gap-3 font-medium text-lg'>
                        <p>Home</p>
                        <span>/</span>
                        <p>Book Appointment</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Appointment Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase">Schedule Your Visit</h2>
                                <p className="text-gray-600 text-lg">
                                    Fill out the form below to book your appointment. Our team will contact you to confirm your booking within 24 hours.
                                </p>
                            </div>

                            {/* FormSubmit Integration */}
                            <form
                                action="https://formsubmit.co/oracleeyehospital@gmail.com"
                                method="POST"
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >
                                {/* FormSubmit Configuration - Hidden Fields */}
                                <input type="hidden" name="_subject" value="New Appointment Booking Request!" />
                                <input type="hidden" name="_captcha" value="false" />
                                <input type="hidden" name="_template" value="table" />
                                <input type="hidden" name="_next" value="https://oracleeyehospital.com/thankyou" />

                                {/* Personal Information */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Phone Number *
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address *
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                            placeholder="Enter your email address"
                                        />
                                    </div>
                                </div>

                                {/* Appointment Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Preferred Date *
                                        </label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="date"
                                                id="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleInputChange}
                                                required
                                                min={new Date().toISOString().split('T')[0]}
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                                            Preferred Time *
                                        </label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <select
                                                id="time"
                                                name="time"
                                                value={formData.time}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg appearance-none bg-white"
                                            >
                                                <option value="">Select a time slot</option>
                                                {timeSlots.map((slot, index) => (
                                                    <option key={index} value={slot}>{slot}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Service Required *
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg appearance-none bg-white"
                                    >
                                        <option value="">Select a service</option>
                                        {services.map((service, index) => (
                                            <option key={index} value={service}>{service}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Additional Message (Optional)
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows="4"
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg resize-none"
                                        placeholder="Any specific concerns or additional information..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-pink-600 via-pink-700 to-purple-700 text-white font-bold py-5 px-8 rounded-xl text-xl hover:from-pink-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer"
                                >
                                    BOOK YOUR VISIT WITH US!
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Contact Information */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 sticky top-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Visit Us</h4>
                                        <p className="text-gray-600 mt-1">
                                            181 Ram Ganga Vihar Phase 1 MDA <br /> In front of Sale Tax Office, <br /> Stadium Rd, near Yum Yum Bakery, <br /> Moradabad, Uttar Pradesh 244105
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Call Us</h4>
                                        <p className="text-gray-600 mt-1">
                                            +91 7500503111 <br />
                                            +91 8006803111<br />
                                            
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Email Us</h4>
                                        <p className="text-gray-600 mt-1">
                                            oracleeyecare@gmail.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <Clock className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Working Hours</h4>
                                        <p className="text-gray-600 mt-1">
                                            Mon - Sat: 08:00AM - 08:00PM<br />
                                            Sunday: 10:00AM - 4:00PM
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Emergency Notice */}
                            <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500 rounded-xl">
                                <div className="flex items-center">
                                    <AlertCircle className="w-6 h-6 text-red-500 mr-3" />
                                    <h4 className="font-semibold text-red-700">Emergency?</h4>
                                </div>
                                <p className="text-red-600 mt-2 text-sm">
                                    For urgent eye care needs, please call us immediately at +91-8004003111
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppointmentPage;

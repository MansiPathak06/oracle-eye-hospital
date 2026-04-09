import { useState, useEffect } from 'react';
import { CheckCircle, ArrowLeft, Mail, Phone, MapPin, Calendar, Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Thankyou() {
    const navigate = useNavigate();
    const [showAnimation, setShowAnimation] = useState(false);

    useEffect(() => {
        setShowAnimation(true);
        // Auto redirect after 10 seconds (optional)
        // const timer = setTimeout(() => {
        //     navigate('/');
        // }, 10000);
        // return () => clearTimeout(timer);
    }, []);

    const handleBackHome = () => {
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Matching your original design */}
            <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-15'>
                <div className='uppercase flex justify-center items-center flex-col text-white'>
                    <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold mb-8'> Thank You</h1>
                    <div className='flex justify-center items-center gap-3 font-medium'>
                        <p> home</p>
                        <span>/</span>
                        <p>Thank You</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                    <div className="text-center p-12 lg:p-16">
                        {/* Success Animation */}
                        <div className={`mb-8 transform transition-all duration-1000 ${showAnimation ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </div>
                        </div>

                        {/* Thank You Message */}
                        <div className={`transform transition-all duration-1000 delay-300 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 uppercase">
                                Message Sent Successfully!
                            </h2>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                                Thank you for reaching out to VisionCare Hospital. We have received your message and 
                                our team will get back to you within 24 hours.
                            </p>
                        </div>

                        {/* What Happens Next Section */}
                        <div className={`transform transition-all duration-1000 delay-500 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="bg-blue-50 rounded-xl p-8 mb-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase">What Happens Next?</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Mail className="w-8 h-8 text-white" />
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Confirmation</h4>
                                        <p className="text-gray-600">You'll receive an email confirmation shortly with your message details.</p>
                                    </div>

                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <User className="w-8 h-8 text-white" />
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Team Review</h4>
                                        <p className="text-gray-600">Our healthcare team will review your message and prepare a personalized response.</p>
                                    </div>

                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Phone className="w-8 h-8 text-white" />
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">We'll Contact You</h4>
                                        <p className="text-gray-600">Expect to hear from us within 24 hours via your preferred contact method.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information Reminder */}
                        <div className={`transform transition-all duration-1000 delay-700 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="bg-gray-50 rounded-xl p-8 mb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6 uppercase">Need Immediate Assistance?</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-3">
                                            <Phone className="w-6 h-6 text-white" />
                                        </div>
                                        <h4 className="font-semibold text-gray-900">Emergency</h4>
                                        <p className="text-blue-600 font-medium">+1 (555) 987-6543</p>
                                    </div>

                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-3">
                                            <Clock className="w-6 h-6 text-white" />
                                        </div>
                                        <h4 className="font-semibold text-gray-900">24/7 Support</h4>
                                        <p className="text-blue-600 font-medium">Always Available</p>
                                    </div>

                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-3">
                                            <Calendar className="w-6 h-6 text-white" />
                                        </div>
                                        <h4 className="font-semibold text-gray-900">Appointments</h4>
                                        <p className="text-blue-600 font-medium">Book Online</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className={`transform transition-all duration-1000 delay-900 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={handleBackHome}
                                    className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition duration-200 shadow-lg hover:shadow-xl cursor-pointer"
                                >
                                    <ArrowLeft className="w-5 h-5 mr-2" />
                                    Back to Home
                                </button>
                        
                                
                                <button
                                    onClick={() => navigate('/contact')}
                                    className="inline-flex items-center justify-center px-8 py-4 bg-gray-600 text-white font-medium rounded-md hover:bg-gray-700 transition duration-200 cursor-pointer"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className={`transform transition-all duration-1000 delay-1100 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl">
                                <h4 className="text-lg font-semibold text-gray-900 mb-3 uppercase">Your Health, Our Priority</h4>
                                <p className="text-gray-600 leading-relaxed">
                                    At VisionCare Hospital, we're committed to providing exceptional healthcare services. 
                                    Your message helps us understand your needs better and serve you more effectively.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

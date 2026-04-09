'use client'

import { useState, useEffect } from 'react';
import {
    X, MessageCircle, Play, Calendar,
    Building2,
    Stethoscope,
    Eye,
    Phone,
    Star,
    Info, Mail
} from 'lucide-react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState('welcome');
    const [userInfo, setUserInfo] = useState({ name: '', email: '' });
    const [messageCount, setMessageCount] = useState(0);
    const [chatHistory, setChatHistory] = useState([]);
    const [selectedService, setSelectedService] = useState(null);
    const [awaitingInput, setAwaitingInput] = useState(null);
    const [isTyping, setIsTyping] = useState(false);
    const [showServices, setShowServices] = useState(false);

    // New states for detailed form
    const [detailedForm, setDetailedForm] = useState({
        name: '',
        email: '',
        contact: '',
        service: '',
        appointmentTime: '',
        appointmentDay: '',
        message: ''
    });
    const [isFormStep, setIsFormStep] = useState(false);
    const [currentFormField, setCurrentFormField] = useState('contact');
    const [formType, setFormType] = useState(''); // 'appointment' or 'contact'

    const MESSAGE_LIMIT = 10;

    const hospitalInfo = {
        name: "Oracle Eye Hospital",
        tagline: "We are online to assist you",
        description: "Oracle Eye Hospital is a leading super speciality eye hospital in Moradabad. The hospital is being led by world-acclaimed eye surgeon Dr. Girjesh Kain.",
        vision: "Oracle Eye Hospital's vision is to provide highest quality eye care services to all."
    };

    const services = [
        { id: 'appointment', label: 'Book An Appointment', icon: Calendar },
        { id: 'specialization', label: 'Our Specialization', icon: Building2 },
        { id: 'doctors', label: 'Our Doctors', icon: Stethoscope },
        { id: 'eye-info', label: 'To Know About Eye', icon: Eye },
        { id: 'callback', label: 'Request A Callback', icon: Phone },
        { id: 'testimonials', label: 'Testimonials', icon: Star },
        { id: 'about', label: 'About Us', icon: Info },
        { id: 'contact', label: 'Contact Us', icon: Mail }
    ];

    useEffect(() => {
        if (isOpen && currentStep === 'welcome') {
            initializeChat();
        }
    }, [isOpen]);

    const [showVideo, setShowVideo] = useState(false);

    const initializeChat = () => {
        setChatHistory([]);
        setIsTyping(true);

        // First message - Welcome
        setTimeout(() => {
            addMessage('bot', `Welcome To ${hospitalInfo.name}!`);
        }, 1000);

        // Second message - Hospital description
        setTimeout(() => {
            addMessage('bot', hospitalInfo.description);
        }, 3500);

        // Third message - Vision
        setTimeout(() => {
            addMessage('bot', hospitalInfo.vision);
        }, 6000);

        // Fourth message - Hi, how can I help you
        setTimeout(() => {
            addMessage('bot', 'Hi, how can I help you?');
        }, 8500);

        // Fifth message - Oracle Hospital provides services
        setTimeout(() => {
            const servicesMessage = `Oracle Hospital provides you various services like:\n\n• Eye Consultations\n• Cataract Surgery\n• Retina Treatment\n• LASIK Surgery\n• Glaucoma Care\n• Pediatric Ophthalmology`;
            addMessage('bot', servicesMessage);
        }, 11000);

        // Show video profile section after all messages
        setTimeout(() => {
            setIsTyping(false);
            setShowVideo(false); // Reset video state when showing profile
            setCurrentStep('video-profile');
        }, 13500);
    };

    const addMessage = (type, content, redirect = null, isMoreServices = false) => {
        const newMessage = {
            type,
            content,
            redirect,
            isMoreServices,
            timestamp: new Date()
        };
        setChatHistory(prev => [...prev, newMessage]);
    };

    const addMessageWithDelay = (type, content, delay = 2000, redirect = null) => {
        setIsTyping(true);
        setTimeout(() => {
            addMessage(type, content, redirect);
            setIsTyping(false);
        }, delay);
    };

    const handleServiceClick = (serviceId) => {
        if (messageCount >= MESSAGE_LIMIT) {
            addMessage('bot', 'Message limit reached. Please refresh to continue.');
            return;
        }

        const selectedService = services.find(service => service.id === serviceId);
        addMessage('user', selectedService.label);

        // Hide services after selection
        setShowServices(false);

        setSelectedService(serviceId);
        setAwaitingInput('name');

        // Ask for name with human-like delay
        addMessageWithDelay('bot', 'May we know your name please?', 2000);
        setMessageCount(prev => prev + 1);
    };

    const handleUserInput = (input) => {
        if (awaitingInput === 'name') {
            setUserInfo(prev => ({ ...prev, name: input }));
            addMessage('user', input);
            setAwaitingInput('email');

            // Ask for email with human-like delay
            addMessageWithDelay('bot', 'May we know your email please?', 2500);
        } else if (awaitingInput === 'email') {
            setUserInfo(prev => ({ ...prev, email: input }));
            addMessage('user', input);
            setAwaitingInput(null);

            // Provide service information with human-like delay
            setTimeout(() => {
                handleServiceResponse(selectedService, input);
            }, 3000);
        } else if (awaitingInput === 'form') {
            // Handle detailed form inputs
            addMessage('user', input);
            handleFormInput(input);
        }
    };

    // New function for form handling
    const handleFormInput = (input) => {
        switch (currentFormField) {
            case 'contact':
                setDetailedForm(prev => ({ ...prev, contact: input }));
                setCurrentFormField('service');
                addMessageWithDelay('bot', 'What service do you need? (e.g., Eye Checkup, Cataract Surgery, etc.)', 1500);
                break;
            case 'service':
                setDetailedForm(prev => ({ ...prev, service: input }));
                if (formType === 'appointment') {
                    setCurrentFormField('day');
                    addMessageWithDelay('bot', 'Which day would you prefer? (e.g., Taday, Tomorrow, Next Week etc.)', 1500);
                } else {
                    setCurrentFormField('message');
                    addMessageWithDelay('bot', 'Please describe your query or any additional message:', 1500);
                }
                break;
            case 'day':
                setDetailedForm(prev => ({ ...prev, appointmentDay: input }));
                setCurrentFormField('time');
                addMessageWithDelay('bot', 'What time would be convenient? (e.g., 10:00 AM, 2:30 PM, Morning, Evening, etc.)', 1500);
                break;
            case 'time':
                setDetailedForm(prev => ({ ...prev, appointmentTime: input }));
                setCurrentFormField('message');
                addMessageWithDelay('bot', 'Any additional message or specific concerns? (Optional)', 1500);
                break;
            case 'message':
                setDetailedForm(prev => ({ ...prev, message: input }));
                setAwaitingInput(null);
                setIsFormStep(false);

                // Submit form and show confirmation
                setTimeout(() => {
                    submitToFormSubmit();
                }, 1500);
                break;
        }
    };

    // Helper function for form placeholders
    const getFormPlaceholder = () => {
        switch (currentFormField) {
            case 'contact': return 'Enter your contact number...';
            case 'service': return 'Enter required service...';
            case 'day': return 'Enter preferred day...';
            case 'time': return 'Enter preferred time...';
            case 'message': return 'Enter your message (optional)...';
            default: return 'Type your response...';
        }
    };

    // FormSubmit integration function
    const submitToFormSubmit = async () => {
        setIsTyping(true);

        const formData = new FormData();
        formData.append('name', detailedForm.name);
        formData.append('email', detailedForm.email);
        formData.append('contact', detailedForm.contact);
        formData.append('service', detailedForm.service);
        if (formType === 'appointment') {
            formData.append('appointment_day', detailedForm.appointmentDay);
            formData.append('appointment_time', detailedForm.appointmentTime);
        }
        formData.append('message', detailedForm.message);
        formData.append('form_type', formType);

        try {
            // Replace 'info@oracleeye.com' with Oracle Eye Hospital's actual email
            await fetch('https://formsubmit.co/oracleeyehospital@gmail.com', {
                method: 'POST',
                body: formData
            });

            setTimeout(() => {
                setIsTyping(false);
                if (formType === 'appointment') {
                    addMessage('bot', `Thank you ${detailedForm.name}! Your appointment request has been submitted successfully. We'll contact you at ${detailedForm.contact} to confirm your appointment for ${detailedForm.appointmentDay} at ${detailedForm.appointmentTime}.`);
                } else {
                    addMessage('bot', `Thank you ${detailedForm.name}! Your inquiry has been submitted successfully. We'll get back to you at ${detailedForm.contact} or ${detailedForm.email} soon.`);
                }

                setTimeout(() => {
                    addMessage('bot', 'Would you like to explore more services?', null, true);
                }, 3000);
            }, 2000);

        } catch (error) {
            setTimeout(() => {
                setIsTyping(false);
                addMessage('bot', 'There was an issue submitting your request. Please try again or call us directly at +91-7500503111');
            }, 2000);
        }
    };

    const handleServiceResponse = (serviceId, email) => {
        setIsTyping(true);

        const responses = {
            'appointment': {
                content: `Hello ${userInfo.name}!\n\nI'll help you book an appointment. I need a few more details to complete your booking.`,
                redirect: null,
                needsDetailedForm: true
            },
            'contact': {
                content: `Hi ${userInfo.name}!\n\nI'll help you get in touch with us. Let me collect some additional information.`,
                redirect: null,
                needsDetailedForm: true
            },
            'doctors': {
                content: `Dear ${userInfo.name},\n\nOur Expert Doctors:\n👨‍⚕️ Dr. Girjesh Kain - Cataract & Refractive Surgeon\n👨‍⚕️ Dr. Ramesh Kumar - Glaucoma Surgeon\n👨‍⚕️ Dr. Jayant Guha - Cataract Specialist\nAll doctors are available for consultation.`,
                redirect: null
            },
            'specialization': {
                content: `Hi ${userInfo.name}!\n\nOur Specializations:\n🔍 Cataract Surgery\n👁️ Retina Treatment\n💚 Glaucoma Care\n✨ LASIK Surgery\n👶 Pediatric Ophthalmology\n🩺 Comprehensive Eye Exams\n\nWe provide world-class treatment in all areas.`,
                redirect: null
            },
            'testimonials': {
                content: `Dear ${userInfo.name},\n\nDR C P SINGH:\nMy mother & father got operated for cataract surgery at Oracle Eye Hospital by Dr Girjesh Kain, most trustworthy surgeon with Good experience.\n\nWe have 500+ satisfied patients!`,
                redirect: '/testimonials'
            },
            'about': {
                content: `Hello ${userInfo.name}!\n\n${hospitalInfo.description}\n\n${hospitalInfo.vision}\n\n🏥 Established: 2010\n👥 Team: 50+ professionals\n🎯 Mission: Providing excellent eye care to all`,
                redirect: '/chairmanmessage'
            },
            'callback': {
                content: `Dear ${userInfo.name},\n\nThank you for choosing Oracle Eye Hospital!\n\nWe offer a wide range of advanced eye care services to meet your needs.\n\n📞 Contact Us:\n1. +91 7500503111\n2. +91 8006803111\n\n💻 You can also book your appointment conveniently through our website.\n\nWe look forward to providing you with the best eye care experience.`,
                redirect: '/contact'
            },
            'eye-info': {
                content: `Hello ${userInfo.name}!\n\nEye Care Tips:\n👁️ Regular eye checkups every 6 months\n🥕 Eat vitamin A rich foods\n💧 Keep eyes hydrated\n😎 Wear sunglasses outdoors\n💻 Take breaks from screens\n\nEarly detection prevents major problems!`,
                redirect: null
            }
        };

        const response = responses[serviceId];
        if (response) {
            setTimeout(() => {
                setIsTyping(false);
                addMessage('bot', response.content);

                if (response.needsDetailedForm) {
                    // Start detailed form collection
                    setFormType(serviceId);
                    setDetailedForm(prev => ({ ...prev, name: userInfo.name, email: userInfo.email }));
                    setIsFormStep(true);
                    setCurrentFormField('contact');

                    setTimeout(() => {
                        addMessage('bot', 'Please provide your contact number:');
                        setAwaitingInput('form');
                    }, 1500);
                }
            }, 2000);

            // Only add redirect and more services for non-form services
            if (!response.needsDetailedForm) {
                setTimeout(() => {
                    addMessage('bot', `Read More ${services.find(s => s.id === serviceId)?.label || 'Information'}`, response.redirect);
                }, 4500);

                setTimeout(() => {
                    addMessage('bot', 'Would you like to explore more services?', null, true);
                }, 6000);
            }
        }
    };

    const handleRedirect = (url) => {
        window.location.href = url;
    };

    const handleMoreServices = () => {
        setShowServices(true);
        // Scroll to bottom to show services
        setTimeout(() => {
            const messagesArea = document.querySelector('.messages-area');
            if (messagesArea) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }
        }, 100);
    };

    return (
        <>
            {/* Chat Toggle Button - Responsive */}
            <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-orange-500 hover:bg-orange-600 text-white p-3 sm:p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
                >
                    {isOpen ? <X size={24} className="sm:w-8 sm:h-8" /> : <MessageCircle size={24} className="sm:w-8 sm:h-8" />}
                </button>
            </div>

            {/* Chat Window - Fixed Height on Mobile */}
            {isOpen && (
                <div className="fixed bottom-20 left-4 right-4 h-[70vh] sm:bottom-24 sm:right-6 sm:left-auto sm:w-96 sm:h-[500px] bg-white rounded-lg shadow-2xl border z-50 flex flex-col">
                    {/* Header with Close Button - Responsive */}
                    <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-3 sm:p-4 rounded-t-lg flex items-center justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center">
                                <span className="text-purple-600 font-bold text-xs sm:text-sm">👁️</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm sm:text-base">{hospitalInfo.name}</h3>
                                <p className="text-xs sm:text-sm opacity-90">{hospitalInfo.tagline}</p>
                            </div>
                        </div>
                        {/* Close button for mobile */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="sm:hidden p-1 hover:bg-purple-700 rounded"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area - Responsive */}
                    <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2 sm:space-y-3 messages-area">
                        {chatHistory.map((message, index) => (
                            <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] sm:max-w-xs p-2 sm:p-3 rounded-lg ${message.type === 'user'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    <p className="text-xs sm:text-sm whitespace-pre-line">{message.content}</p>

                                    {/* Redirect Button - Responsive */}
                                    {message.redirect && (
                                        <button
                                            onClick={() => handleRedirect(message.redirect)}
                                            className="mt-2 bg-blue-500 text-white px-2 sm:px-3 py-1 rounded text-xs hover:bg-blue-600 flex items-center gap-1"
                                        >
                                            ➤ {message.content}
                                        </button>
                                    )}

                                    {/* More Services Button - Responsive */}
                                    {message.isMoreServices && (
                                        <button
                                            onClick={handleMoreServices}
                                            className="mt-2 bg-purple-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm hover:bg-purple-700 w-full"
                                        >
                                            More Services
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Typing Indicator - Responsive */}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 p-2 sm:p-3 rounded-lg">
                                    <div className="flex space-x-1">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Video Profile Section - Responsive */}
                        {currentStep === 'video-profile' && (
                            <div className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                                <div className="relative bg-purple-600 text-white p-3 sm:p-4 rounded mb-2">
                                    <h4 className="font-semibold text-sm sm:text-base">Hospital Profile</h4>
                                    {!showVideo ? (
                                        // Show Play button initially
                                        <div
                                            className="flex items-center justify-center mt-2 cursor-pointer hover:opacity-80 transition-opacity"
                                            onClick={() => setShowVideo(true)}
                                        >
                                            <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-80" />
                                        </div>
                                    ) : (
                                        // Show iframe when Play is clicked
                                        <iframe
                                            src="https://www.youtube.com/embed/zMxLklOuN5U?si=zD7H7yPhrRl0HrY-"
                                            title="Oracle Eye Hospital Profile"
                                            className="w-full h-28 sm:h-32 rounded mt-2"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    )}
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                                    {!showVideo ? 'Watch Our Hospital Video Profile' : 'Oracle Eye Hospital Profile Video'}
                                </p>
                                {showVideo && (
                                    <button
                                        onClick={() => setShowVideo(false)}
                                        className="w-full bg-gray-500 text-white py-1 rounded text-xs hover:bg-gray-600 mb-2"
                                    >
                                        Close Video
                                    </button>
                                )}
                                <button
                                    onClick={() => {
                                        setCurrentStep('services');
                                        setShowServices(true);
                                        setShowVideo(false); // Reset video when moving to services
                                    }}
                                    className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 text-sm sm:text-base"
                                >
                                    Continue to Services
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Input Area for Chat Messages - Responsive */}
                    {awaitingInput && (
                        <div className="p-3 sm:p-4 border-t">
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                const input = e.target.message.value.trim();
                                if (input) {
                                    handleUserInput(input);
                                    e.target.reset();
                                }
                            }}>
                                <div className="flex gap-2">
                                    <input
                                        name="message"
                                        type={awaitingInput === 'email' ? 'email' : awaitingInput === 'form' && currentFormField === 'contact' ? 'tel' : 'text'}
                                        placeholder={
                                            awaitingInput === 'name' ? 'Enter your name...' :
                                                awaitingInput === 'email' ? 'Enter your email...' :
                                                    awaitingInput === 'form' ? getFormPlaceholder() : 'Type your message...'
                                        }
                                        className="flex-1 px-2 sm:px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                                        required
                                        autoFocus
                                    />
                                    <button
                                        type="submit"
                                        className="bg-purple-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-purple-700 text-sm"
                                    >
                                        Send
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Services Grid - Responsive */}
                    {showServices && (
                        <div className="p-3 sm:p-4 border-t max-h-60 overflow-y-auto">
                            <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                                Please select one of the options to know more, or ask your own question
                            </p>
                            <div className="space-y-2">
                                {/* Single centered button */}
                                <div className="flex justify-center">
                                    <button
                                        onClick={() => handleServiceClick('appointment')}
                                        className="px-3 w-full py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Book An Appointment
                                    </button>
                                </div>

                                {/* Two buttons per row on mobile, same on desktop */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <button
                                        onClick={() => handleServiceClick('specialization')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Our Specialization
                                    </button>
                                    <button
                                        onClick={() => handleServiceClick('doctors')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Our Doctors
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <button
                                        onClick={() => handleServiceClick('eye-info')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        To Know About Eye
                                    </button>
                                    <button
                                        onClick={() => handleServiceClick('callback')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Request A Callback
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <button
                                        onClick={() => handleServiceClick('testimonials')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Testimonials
                                    </button>
                                    <button
                                        onClick={() => handleServiceClick('about')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        About Us
                                    </button>
                                    <button
                                        onClick={() => handleServiceClick('contact')}
                                        className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition-colors"
                                        disabled={messageCount >= MESSAGE_LIMIT}
                                    >
                                        Contact Us
                                    </button>
                                </div>
                            </div>

                            <div className="mt-2 sm:mt-3 text-xs text-gray-500 text-center">
                                Messages: {messageCount}/{MESSAGE_LIMIT}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    );
};

export default Chatbot;

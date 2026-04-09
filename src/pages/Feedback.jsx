import React, { useState } from 'react';
import { Star, User, Mail, MessageSquare, CheckCircle, AlertCircle, ThumbsUp, Award, Heart } from 'lucide-react';

const FeedbackPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rating: 0,
        serviceType: '',
        experience: '',
        recommendation: '',
        improvements: '',
        testimonial: false
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [hoveredStar, setHoveredStar] = useState(0);

    const serviceTypes = [
        'Cataract Surgery',
        'Glaucoma Treatment',
        'Retinal Services',
        'Pediatric Eye Care',
        'Corneal Services',
        'General Eye Checkup',
        'LASIK Surgery',
        'Emergency Eye Care',
        'Consultation',
        'Follow-up Visit'
    ];

    const experienceOptions = [
        'Excellent - Exceeded expectations',
        'Very Good - Met expectations',
        'Good - Satisfactory service',
        'Fair - Needs improvement',
        'Poor - Very dissatisfied'
    ];

    const recommendationOptions = [
        'Definitely would recommend',
        'Probably would recommend',
        'Might or might not recommend',
        'Probably would not recommend',
        'Definitely would not recommend'
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleStarClick = (rating) => {
        setFormData(prev => ({
            ...prev,
            rating
        }));
    };

    // Remove old handleSubmit - FormSubmit will handle it directly
    const handleSubmit = (e) => {
        // Validate required fields before submission
        if (!formData.name || !formData.email || !formData.rating || !formData.serviceType || !formData.experience || !formData.recommendation) {
            e.preventDefault();
            alert('Please fill in all required fields');
            return;
        }
        // Let FormSubmit handle the form submission
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-2xl w-full">
                    <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Thank You for Your Feedback!</h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Your valuable feedback helps us improve our services and provide better eye care to all our patients.
                    </p>
                    <div className="bg-gradient-to-r from-pink-600 via-pink-700 to-purple-700 text-white rounded-2xl p-6">
                        <div className="flex justify-center mb-3">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-6 h-6 ${i < formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <p className="text-lg font-semibold">Your Rating: {formData.rating}/5 stars</p>
                        <p className="mt-2">Service: {formData.serviceType}</p>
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
                    <h1 className='text-4xl lg:text-6xl md:text-5xl font-bold mb-8 uppercase'>Share Your Feedback</h1>
                    <div className='flex justify-center items-center gap-3 font-medium text-lg uppercase'>
                        <p>Home</p>
                        <span>/</span>
                        <p>Feedback</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Feedback Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            <div className="mb-8">
                                <h2 className="text-3xl font-medium text-gray-800 mb-4 uppercase">We Value Your Opinion</h2>
                                <p className="text-gray-600 text-lg">
                                    Please share your experience with Oracle Eye Care. Your feedback helps us continuously improve our services and patient care.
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
                                <input type="hidden" name="_subject" value="New Patient Feedback - Oracle Eye Care" />
                                <input type="hidden" name="_captcha" value="false" />
                                <input type="hidden" name="_template" value="table" />
                                <input type="hidden" name="_next" value="https://oracleeyehospital.com/thankyou"  />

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
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                                placeholder="Enter your full name"
                                                required
                                            />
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
                                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg"
                                                placeholder="Enter your email address"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Hidden Rating Field for FormSubmit */}
                                <input type="hidden" name="rating" value={formData.rating} />

                                {/* Rating Section - Visual Only */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-4">
                                        Overall Rating *
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => handleStarClick(star)}
                                                onMouseEnter={() => setHoveredStar(star)}
                                                onMouseLeave={() => setHoveredStar(0)}
                                                className="focus:outline-none transition-transform hover:scale-110"
                                            >
                                                <Star
                                                    className={`w-10 h-10 ${star <= (hoveredStar || formData.rating)
                                                            ? 'fill-yellow-400 text-yellow-400'
                                                            : 'text-gray-300'
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                        <span className="ml-4 text-lg font-medium text-gray-700">
                                            {formData.rating > 0 ? `${formData.rating}/5` : 'Click to rate'}
                                        </span>
                                    </div>
                                </div>

                                {/* Service Type */}
                                <div>
                                    <label htmlFor="serviceType" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Service You Received *
                                    </label>
                                    <select
                                        id="serviceType"
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg appearance-none bg-white"
                                        required
                                    >
                                        <option value="">Select the service you received</option>
                                        {serviceTypes.map((service, index) => (
                                            <option key={index} value={service}>{service}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Experience */}
                                <div>
                                    <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                                        How was your overall experience? *
                                    </label>
                                    <select
                                        id="experience"
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg appearance-none bg-white"
                                        required
                                    >
                                        <option value="">Select your experience level</option>
                                        {experienceOptions.map((option, index) => (
                                            <option key={index} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Recommendation */}
                                <div>
                                    <label htmlFor="recommendation" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Would you recommend us to others? *
                                    </label>
                                    <select
                                        id="recommendation"
                                        name="recommendation"
                                        value={formData.recommendation}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg appearance-none bg-white"
                                        required
                                    >
                                        <option value="">Select recommendation level</option>
                                        {recommendationOptions.map((option, index) => (
                                            <option key={index} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Improvements */}
                                <div>
                                    <label htmlFor="improvements" className="block text-sm font-semibold text-gray-700 mb-2">
                                        How can we improve our services? (Optional)
                                    </label>
                                    <textarea
                                        id="improvements"
                                        name="improvements"
                                        value={formData.improvements}
                                        onChange={handleInputChange}
                                        rows="4"
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-lg resize-none"
                                        placeholder="Share your suggestions for improvement..."
                                    ></textarea>
                                </div>

                                {/* Testimonial Permission */}
                                <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border-2 border-pink-100">
                                    <div className="flex items-start space-x-3">
                                        <input
                                            type="checkbox"
                                            id="testimonial"
                                            name="testimonial"
                                            checked={formData.testimonial}
                                            onChange={handleInputChange}
                                            className="mt-1 w-5 h-5 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                                        />
                                        <div>
                                            <label htmlFor="testimonial" className="text-sm font-semibold text-gray-700 cursor-pointer">
                                                Permission to use as testimonial
                                            </label>
                                            <p className="text-sm text-gray-600 mt-1">
                                                I give Oracle Eye Care permission to use my feedback as a testimonial on their website or marketing materials (your personal information will remain confidential).
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-pink-600 via-pink-700 to-purple-700 text-white font-bold py-5 px-8 rounded-xl text-xl hover:from-pink-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer"
                                >
                                    SUBMIT YOUR FEEDBACK
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Why Feedback Matters */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 sticky top-8">
                            <h3 className="text-2xl font-medium text-gray-800 mb-6 uppercase">Why Your Feedback Matters</h3>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <ThumbsUp className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Improve Care</h4>
                                        <p className="text-gray-600 mt-1">
                                            Your feedback helps us enhance our patient care and treatment quality.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <Award className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Service Excellence</h4>
                                        <p className="text-gray-600 mt-1">
                                            We strive for excellence and your input guides our improvement efforts.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <Heart className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Patient Satisfaction</h4>
                                        <p className="text-gray-600 mt-1">
                                            Your satisfaction is our priority, and your voice helps us deliver better.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 rounded-xl">
                                        <MessageSquare className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-lg">Open Communication</h4>
                                        <p className="text-gray-600 mt-1">
                                            We value open dialogue and transparent communication with our patients.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Confidentiality Notice */}
                            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-500 rounded-xl">
                                <div className="flex items-center">
                                    <AlertCircle className="w-6 h-6 text-blue-500 mr-3" />
                                    <h4 className="font-semibold text-blue-700">Confidentiality</h4>
                                </div>
                                <p className="text-blue-600 mt-2 text-sm">
                                    All feedback is treated confidentially and is used solely for improving our services.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeedbackPage;

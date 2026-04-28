import React, { useState } from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Clock } from 'lucide-react';

import { useNavigate } from 'react-router-dom';



import Image1 from '../assets/ayushman-bharat.jpg';
// import Image2 from '../assets/bajaj.jpg';
// import Image3 from '../assets/birla.jpg';
// import Image4 from '../assets/care_health_insurance_logo.jpg';
// import Image5 from '../assets/cghs.jpg';
// import Image6 from '../assets/Vidal-health.jpg';
// import Image7 from '../assets/vipul-med.jpg';
// import Image8 from '../assets/ERICSON-INSURANCE-TPA-PVT.jpg';
// import Image9 from '../assets/ECHS.jpg';
// import Image10 from '../assets/genius.jpg';
// import Image11 from '../assets/ewa.jpg';
// import Image12 from '../assets/hdfc.jpg';
// import Image13 from '../assets/health-insurance.jpg';
// import Image14 from '../assets/health-india.jpg';
// import Image15 from '../assets/icici.jpg';
// import Image17 from '../assets/unitedhealthcare.jpg';
// import Image19 from '../assets/star.jpg';
// import Image22 from '../assets/raksha-tpa-logo.jpg';
// import Image23 from '../assets/paramount.jpg';
// import Image24 from '../assets/med.jpg';
// import Image25 from '../assets/md-india.jpg';
// import Image26 from '../assets/max.jpg';
// import Image27 from '../assets/manipal-cigna.jpg';
// import Image28 from '../assets/logo_transparant.jpg';



const Empanelment = () => {

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/Appointment');
        window.scrollTo({
            top: 0, behavior: 'smooth',
        })
    }

    const logos = [
        // { id: 1, name: "ECHS", src: Image9, alt: "ECHS Health Scheme" },
        { id: 1, name: "Ayushman Bharat", src: Image1, alt: "Ayushman Bharat Health Scheme" },
        // { id: 3, name: "Star Health", src: Image19, alt: "Star Health Insurance" },
        // { id: 4, name: "Care Health", src: Image4, alt: "Care Health Insurance" },
        // { id: 5, name: "Raksha TPA", src: Image22, alt: "Raksha TPA Health Insurance" },
        // { id: 6, name: "MD India", src: Image25, alt: "MD India Health Services" },
        // { id: 7, name: "Medi Assist", src: Image24, alt: "Medi Assist Health Insurance" },
        // { id: 8, name: "FHPL", src: Image28, alt: "FHPL Insurance" },
        // { id: 9, name: "Vipul MedCorp TPA", src: Image7, alt: "Vipul MedCorp TPA Services" },
        // { id: 10, name: "Vidal Health", src: Image6, alt: "Vidal Health Insurance" },
        // { id: 11, name: "Health Insurance TPA", src: Image13, alt: "Health Insurance TPA of India" },
        // { id: 12, name: "UnitedHealthcare", src: Image17, alt: "UnitedHealthcare Parekh" },
        // { id: 13, name: "HDFC ERGO", src: Image12, alt: "HDFC ERGO General Insurance" },
        // { id: 14, name: "ICICI Lombard", src: Image15, alt: "ICICI Lombard General Insurance" },
        // { id: 15, name: "Paramount Health", src: Image23, alt: "Paramount Health Insurance" },
        // { id: 16, name: "Ericson Insurance", src: Image8, alt: "Ericson Insurance TPA" },
        // { id: 17, name: "Health India", src: Image14, alt: "Health India Insurance TPA Services" },
        // { id: 18, name: "Bajaj Allianz", src: Image2, alt: "Bajaj Allianz Insurance" },
        // { id: 19, name: "Birla Sun Life", src: Image3, alt: "Birla Sun Life Insurance" },
        // { id: 20, name: "CGHS", src: Image5, alt: "CGHS Health Services" },
        // { id: 21, name: "Genius", src: Image10, alt: "Genius Image" },
        // { id: 22, name: "Mancipal", src: Image27, alt: "manipal-cigna Image" },
        // { id: 23, name: "Max", src: Image26, alt: " max Image" },
        // { id: 24, name: "Ewa", src: Image11, alt: " Ewa Image" },

    ];

    const officeHours = [
        { day: 'Monday', hours: '08:00AM - 8:00PM' },
        { day: 'Tuesday', hours: '08:00AM - 8:00PM' },
        { day: 'Wednesday', hours: '08:00AM - 8:00PM' },
        { day: 'Thursday', hours: '08:00AM - 8:00PM' },
        { day: 'Friday', hours: '08:00AM - 8:00PM' },
        { day: 'Saturday', hours: '08:00AM - 8:00PM' },
        { day: 'Sunday', hours: '10:00AM - 4:00PM' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-15'>
                <div className='uppercase flex justify-center items-center flex-col text-white'>
                    <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold  mb-8'> Empanelment</h1>
                    <div className='flex justify-center items-center gap-3 font-medium'>
                        <p> home</p>
                        <span>/</span>
                        <p>Empanelment</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                            <h2 className="text-3xl font-medium text-gray-800 mb-5">EMPANELMENT</h2>
                            <p className="text-[rgba(230,0,120,1)] leading-relaxed mb-10 text-lg">
                                Oracle Eye Care is on panel of Cashless Govt. Pannels TPA Insurance Company Ayushman,
                                CGHS, ECHS, ESI, CRPF Railway, UP Police, BSNL Certified Eye Hospital
                            </p>

                            {/* Insurance Partners Grid - Fixed */}
                            <div className="w-full max-w-6xl mx-auto">
                                <div className="grid grid-cols-4 gap-0 ">
                                    {logos.map((logo) => (
                                        <div
                                            key={logo.id}
                                            className="aspect-square p-2 border-b-1 border-t-1 flex items-center justify-center bg-white hover:bg-[rgba(230,0,120,1)] transition-colors duration-200 cursor-pointer"
                                        >
                                            <img
                                                src={logo.src}
                                                alt={logo.alt}
                                                className="max-w-full max-h-full object-contain"
                                                loading="lazy"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Office Hours */}
                        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 sticky top-8">
                            <div className="flex items-center mb-6">
                                <Clock className="w-6 h-6 text-purple-600 mr-3" />
                                <h3 className="text-xl font-bold text-gray-800">Office Hours</h3>
                            </div>

                            <div className="space-y-3">
                                {officeHours.map((schedule, index) => (
                                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                        <span className="font-medium text-gray-700">{schedule.day}:</span>
                                        <span className="text-purple-600 font-semibold">{schedule.hours}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Contact Info */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="space-y-4">
                                    <div className="flex items-start">
  <MapPin className="w-5 h-5 text-purple-600 mr-3 mt-0.5" />

  <div className="flex flex-col gap-3">
    
    {/* Address 1 */}
    <div>
      <p className="font-semibold text-gray-800">Address</p>
      <p className="text-sm text-gray-600">
        181 Ram Ganga Vihar, Phase 1 MDA,<br />
        Near Yuvraj Residency, Moradabad<br />
        (UP) 244001,
      </p>
    </div>

    {/* Address 2 */}
    <div>
      
      <p className="text-sm text-gray-600">
        High Street, TDI City, Parampara, MDA,<br />
        Moradabad, Uttar Pradesh.
      </p>
    </div>

  </div>
</div>

                                    <div className="flex items-center">
                                        <Phone className="w-5 h-5 text-purple-600 mr-3" />
                                        <div>
                                            <p className="font-semibold text-gray-800">Phone</p>
                                            <p className="text-sm text-gray-600">+91 7500503111</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <Mail className="w-5 h-5 text-purple-600 mr-3" />
                                        <div>
                                            <p className="font-semibold text-gray-800">Email</p>
                                            <p className="text-sm text-gray-600">oracleeyecare@gmail.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <div className="mt-6">
                                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer" onClick={handleNavigate}>
                                    Get Appointment
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Empanelment;

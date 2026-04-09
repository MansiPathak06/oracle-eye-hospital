import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Phone, Mail, Award, BookOpen, Users, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const OracleEyeHospital = () => {

    const navigate = useNavigate();

    const handleNavigate = () =>{
        navigate('/Appointment');
        window.scrollTo({
            top:0, 
            behavior:'smooth',
        });
    };

    const [expandedItems, setExpandedItems] = useState({});

    const publications = [
        {
            id: 1,
            title: "Scheimpflug Imaging for Refractive Surgery",
            author: "Dr Bina John",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            id: 2,
            title: "Management of Amblyopia",
            author: "Dr Bina John",
            content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        },
        {
            id: 3,
            title: "Ophthalmic Instrumentation-Synoptophore",
            author: "Mrs K Ananthalakshmi",
            content: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
        },
        {
            id: 4,
            title: "Keratoconus - Where are we?",
            author: "Dr Sujatha Mohan",
            content: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet."
        }
    ];

    const toggleExpand = (id) => {
        setExpandedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };


    const officeHours = [
        { day: "Monday", time: "08:00AM - 8:00PM" },
        { day: "Tuesday", time: "08:00AM - 8:00PM" },
        { day: "Wednesday", time: "08:00AM - 8:00PM" },
        { day: "Thursday", time: "08:00AM - 8:00PM" },
        { day: "Friday", time: "08:00AM - 8:00PM" },
        { day: "Saturday", time: "08:00AM - 8:00PM" },
        { day: "Sunday", time: "10:00AM - 4:00PM" }
    ];

    return (


        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 ">
            <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-15'>
                <div className='uppercase flex justify-center items-center flex-col text-white'>
                    <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold  mb-8 text-center'> Academic & publication</h1>
                    <div className='flex justify-center items-center gap-3 font-medium'>
                        <p> home</p>
                        <span>/</span>
                        <p>Academic & publication </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-8 px-4">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">

                        {/* Academics Section */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                            <div className="flex items-center mb-8">
                                <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 rounded-full mr-4">
                                    <Users className="w-8 h-8 text-purple-600" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-medium text-gray-800">Academics</h2>
                                    <p className="text-[rgba(230,0,120,1)] font-semibold">Education & Training Programs</p>
                                </div>
                            </div>

                            {/* Awards Section */}
                            <div className="grid md:grid-cols-3 gap-6 mb-8">
                                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 text-center">
                                    <Award className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                                    <h3 className="font-bold text-gray-800">Excellence Award</h3>
                                    <p className="text-sm text-gray-600 mt-2">Recognition for outstanding medical education</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
                                    <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                                    <h3 className="font-bold text-gray-800">Certification</h3>
                                    <p className="text-sm text-gray-600 mt-2">Accredited training programs</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center">
                                    <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                                    <h3 className="font-bold text-gray-800">Fellowship</h3>
                                    <p className="text-sm text-gray-600 mt-2">Advanced specialty training</p>
                                </div>
                            </div>

                            {/* Academic Description */}
                            <div className="prose max-w-none text-gray-700 leading-relaxed">
                                <p className="mb-6">
                                    Oracle Eye Hospital Pvt. Ltd. is approved by the National Board of Examinations to conduct the DNB (Diplomate in National Board of Examinations) training programme since the year 2003. We admit 4 candidates every year, 2 primary and 2 post DG, and have an excellent pass percentage record.
                                </p>

                                <p className="mb-6">
                                    Our training programme provides a broad exposure into all aspects of general ophthalmology and to a wide variety of patient's eye problems ranging from the common to the most complex. At the end of their training they are groomed, nurtured and trained to become a good comprehensive ophthalmologist capable and confident of tackling not only the common ophthalmic problems but also ophthalmic emergencies.
                                </p>

                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
                                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Training Environment</h4>
                                    <p>
                                        We offer a supportive learning focused environment that encourages professional growth and development. Our strong academic programme includes daily lectures, case presentations, weekly journal club and regular CME programmes.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
                                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Advanced Training</h4>
                                    <p>
                                        With ophthalmology becoming more technology oriented, our students have opportunities to work with advanced diagnostic equipment like ultra sound, fundus fluorescein angiogram, indocyanine green angiogram, OCT, Pentacam, IOL master etc.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Post Graduate Program</h4>
                                    <p>
                                        At the end of their training programme our Post Graduates are good comprehensive ophthalmologists, with excellent clinical skills, well versed in the diagnosis and therapy of common ophthalmic problems and are also prepared for the complexities of private practice.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Publications Section */}

                        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border-none px-2 mb-8 ">
                            {/* Header */}
                            <div className="flex items-center p-6 border-b border-gray-100">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                                    <BookOpen className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-medium text-gray-900">Publications</h1>
                                    <p className="text-[rgba(230,0,120,1)] font-semibold text-md mt-1">Scientific Papers & Research</p>
                                </div>
                            </div>

                            {/* Publications List */}
                            <div className="divide-y divide-gray-100 ">
                                {publications.map((publication) => (
                                    <div key={publication.id} className="transition-all duration-200">
                                        {/* Publication Header */}
                                        <div
                                            className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                                            onClick={() => toggleExpand(publication.id)}
                                        >
                                            <div className="flex-1">
                                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                                    {publication.title}
                                                </h3>
                                                <p className="text-purple-600 text-sm font-medium">
                                                    Author: {publication.author}
                                                </p>
                                            </div>
                                            <div className="ml-4 flex-shrink-0">
                                                {expandedItems[publication.id] ? (
                                                    <ChevronDown className="w-5 h-5 text-gray-400 transition-transform duration-200" />
                                                ) : (
                                                    <ChevronRight className="w-5 h-5 text-gray-400 transition-transform duration-200" />
                                                )}
                                            </div>
                                        </div>

                                        {/* Expanded Content */}
                                        {expandedItems[publication.id] && (
                                            <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200">
                                                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-purple-500">
                                                    <p className="text-gray-700 leading-relaxed">
                                                        {publication.content}
                                                    </p>
                                                    <div className="mt-4 flex gap-3">
                                                        <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700 transition-colors duration-200">
                                                            Read Full Paper
                                                        </button>
                                                        <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition-colors duration-200">
                                                            Download PDF
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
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
                                        <span className="text-purple-600 font-semibold">{schedule.time}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Contact Info */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <MapPin className="w-5 h-5 text-purple-600 mr-3 mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-gray-800">Address</p>
                                            <p className="text-sm text-gray-600">
                                                181 Ram Ganga Vihar, Phase 1 MDA,<br />
                                                Near Yuvraj Residency, Moradabad<br />
                                                (UP) 244001
                                            </p>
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

export default OracleEyeHospital;
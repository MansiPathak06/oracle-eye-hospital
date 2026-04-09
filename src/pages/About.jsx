
import { Eye, Users,Target, Heart, Check, Stethoscope, Shield, Award } from 'lucide-react';
import Banner from '../components/Banner';

const About = () => {
    const whyChooseUs = [
        "Experienced team of ophthalmologists",
        "Latest diagnostic & surgical equipment",
        "Comprehensive eye care under one roof",
        "Patient-first approach with personal attention"
    ];

    const facilities = [
        "Fully equipped Operation Theatres",
        "Advanced Diagnostic Labs for retina, cornea & glaucoma",
        "Optical Store with latest eyewear & contact lenses",
        "Comfortable Patient Waiting & Recovery Rooms"
    ];

    const teamMembers = [
        {
            name: "Dr Girjesh Kain",
            role: "Cataract & Refractive Surgeon",
            specialty: "MD (Ophthalmology)",
            experience: "15+ years of experience",
            image: '../../public/images/girgesh.jpeg',
        },
        {
            name: "Dr Ramesh Kumar",
            role: "Glaucoma Surgeon",
            specialty: "MS (Ophthalmology)",
            experience: "Specialized in advanced treatments",
            image: '../../public/images/middle_doctor.jpg',
        },
        {
            name: "Dr Jayant Guha",
            role: "Vitreorentinal Surgeon",
            specialty: "MBBS, DNB",
            experience: "Child eye care specialist",
            image: '../../public/images/dr.jayant_guha.jpg',
        },
        
    ];

    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

                <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center'>
                    <div className='uppercase flex justify-center items-center flex-col text-white'>
                        <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold  mb-8'> About US</h1>
                        <div className='flex justify-center items-center gap-3 font-medium'>
                            <p> home</p>
                            <span>/</span>
                            <p>About us</p>
                        </div>
                    </div>
                </div>
                
               
                {/* About Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 mb-6">
                                <Heart className="w-5 h-5 mr-2 text-white" />
                                <span className="text-sm font-medium text-white ">About Hospital Name Eye Care</span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-medium lg:text-5xl text-gray-800 mb-6 uppercase">
                                Dedicated <span className='text-[rgba(230,0,120,1)]'>to</span> Excellence <span className='text-[rgba(230,0,120,1)]'>in eye care </span>
                            </h2>
                            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                                At Hospital Name, we are dedicated to providing world-class eye care with compassion,
                                precision, and the latest medical advancements. Our goal is to preserve and restore
                                vision, ensuring a brighter future for every patient.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="flex items-center justify-center mb-6">
                                    <Target className="w-8 h-8 mr-3 text-yellow-400" />
                                    <h3 className="text-3xl font-medium">Our Mission</h3>
                                </div>
                                <p className="text-lg text-blue-100 leading-relaxed text-center">
                                    To deliver affordable, advanced, and personalized eye care services that
                                    improve the quality of life for our patients.
                                </p>
                            </div>
                            <div>
                                <div className="flex items-center justify-center mb-6">
                                    <Eye className="w-8 h-8 mr-3 text-pink-400" />
                                    <h3 className="text-3xl font-medium">Our Vision</h3>
                                </div>
                                <p className="text-lg text-blue-100 leading-relaxed text-center">
                                    To be recognized as a leading eye care center known for excellence in
                                    treatment, technology, and patient satisfaction.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 mb-6">
                                <Award className="w-5 h-5 mr-2 text-white" />
                                <span className="text-sm font-medium text-white">Why Choose Us?</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-800 mb-6 uppercase">
                                Excellence in <span className='text-[rgba(230,0,120,1)]'>Every Aspect</span>
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {whyChooseUs.map((item, index) => (
                                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                                        <Check className="w-8 h-8 text-white" />
                                    </div>
                                    <p className="text-gray-700 font-medium text-center leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Facilities */}
                <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 mb-6">
                                <Shield className="w-5 h-5 mr-2 text-white" />
                                <span className="text-sm font-medium text-white">Our Facilities</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-800 mb-6 uppercase">
                                <span className='text-[rgba(230,0,120,1)]'>State-of-the-Art</span> Infrastructure
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {facilities.map((facility, index) => (
                                <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Stethoscope className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{facility}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 mb-6">
                                <Users className="w-5 h-5 mr-2 text-white" />
                                <span className="text-sm font-medium text-white">Our Team</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl  text-gray-800 mb-6 font-medium uppercase">
                                Expert <span className='text-[rgba(230,0,120,1)]'>Doctors</span> & <span className='text-[rgba(230,0,120,1)]'>Specialists</span>
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Our experienced team of healthcare professionals is dedicated to providing
                                exceptional eye care services.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {teamMembers.map((member, index) => (
                                <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                    <div className="aspect-square overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                                        <p className="text-blue-600 font-semibold mb-1">{member.role}</p>
                                        <p className="text-sm text-gray-600 mb-2">{member.specialty}</p>
                                        <p className="text-sm text-[rgba(230,0,120,1)]">{member.experience}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}

                <Banner />
                
            </div>
        </div>

    );
};

export default About;
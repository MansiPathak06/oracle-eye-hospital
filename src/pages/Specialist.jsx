import React from "react";
import Banner from '../components/Banner';

import doctor1 from '../assets/Image.jpeg'
import doctor2 from '../assets/middle_doctor.jpg'
import doctor3 from '../assets/dr.jayant_guha.jpg'




const doctors = [
    {
        name: "Dr Girjesh Kain",
        specialty: "Cataract & Refractive Surgeon",
        img: [doctor1],
        twitter: "https://x.com/Girjeshkain",
        facebook: "https://www.facebook.com/drgirjeshkain",
        insta: "https://www.instagram.com/drgirjesh/",
        experience: "15+ Years",
        bio: "Expert in advanced cataract surgery and laser vision correction"
    },
    {
        name: "Dr Ramesh Kumar",
        specialty: "Glaucoma Surgeon",
        img: [doctor2],
        experience: "12+ Years",
        bio: "Specializes in glaucoma treatment and prevention"
    },
    {
        name: "Dr Rajesh Kumar",
        specialty: "Vitreorentinal Surgeon",
        img: [doctor3],
        experience: "18+ Years",
        bio: "Expert in retinal disorders and vitreous surgery"
    }
];


const departments = [
    "All Department",
    "Cardiology",
    "Dental",
    "Neurology",
    "Pediatric",
    "Pulmonary",
];


export default function Specialists() {
    const [activeDept, setActiveDept] = React.useState("All Department");
    const [email, setEmail] = React.useState("");
    const [hoveredCard, setHoveredCard] = React.useState(null);
    const [isVisible, setIsVisible] = React.useState(false);


    // Animation trigger on component mount
    React.useEffect(() => {
        setIsVisible(true);
    }, []);


    return (
        <div className="font-sans text-gray-900 bg-white">
            {/* Hero Section with Enhanced Animation */}
            <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center relative overflow-hidden'>
                <div className={`uppercase flex justify-center items-center flex-col text-white transform duration-1000`}>
                    <h1 className='text-4xl lg:text-6xl md:text-5xl text-center font-bold mb-8'>
                        meet our specialist
                    </h1>
                    <div className='flex justify-center items-center gap-3 font-medium'>
                        <p>home</p>
                        <span>/</span>
                        <p>Doctors</p>
                    </div>
                </div>
                {/* Floating background elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-white opacity-5 rounded-full animate-bounce"></div>
                <div className="absolute bottom-10 right-10 w-16 h-16 bg-[rgba(230,0,120,1)] opacity-10 rounded-full animate-bounce delay-300"></div>
            </div>


            {/* Enhanced Department Filter Tabs */}
            {/* <nav className="flex justify-center flex-wrap gap-3 py-8 max-w-6xl mx-auto px-4">
                {departments.map((dept, index) => (
                    <button
                        key={dept}
                        onClick={() => setActiveDept(dept)}
                        className={`text-sm font-semibold px-6 py-3 rounded-full border-2 transform transition-all duration-300 hover:scale-105 hover:shadow-lg ${activeDept === dept
                            ? "bg-[rgba(230,0,120,1)] text-white border-[rgba(230,0,120,1)] shadow-md animate-pulse"
                            : "bg-white text-[rgba(230,0,120,1)] border-[rgba(230,0,120,1)] hover:bg-[rgba(230,0,120,0.1)]"
                            }`}
                        style={{
                            animationDelay: `${index * 0.1}s`
                        }}
                    >
                        {dept}
                    </button>
                ))}
            </nav> */}


            {/* Enhanced Doctors Grid */}
            <section className="max-w-6xl mx-auto px-4 mb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {doctors.map(({ name, specialty, img, insta, facebook, twitter, experience, bio }, idx) => (
                    <div
                        key={idx}
                        className={`bg-white rounded-xl shadow-lg p-6 flex flex-col items-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                            }`}
                        style={{
                            animationDelay: `${idx * 0.2}s`
                        }}
                        onMouseEnter={() => setHoveredCard(idx)}
                        onMouseLeave={() => setHoveredCard(null)}
                    >
                        {/* Enhanced Image Container */}
                        <div className="relative w-40 h-40 mb-4 rounded-full overflow-hidden group">
                            <img
                                src={img}
                                alt={name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                            {/* Experience Badge */}
                            <div className="absolute top-2 right-2 bg-[rgba(230,0,120,1)] text-white text-xs px-2 py-1 rounded-full transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                {experience}
                            </div>
                        </div>


                        {/* Enhanced Social Icons */}
                        <div className={`flex gap-3 mb-4 text-white justify-center transform transition-all duration-300 ${hoveredCard === idx ? 'scale-110' : 'scale-100'
                            }`}>
                            {twitter && (
                                <a
                                    href={twitter}
                                    className="bg-blue-900 p-3 rounded-full text-white hover:bg-[rgba(230,0,120,1)] transition-all duration-300 transform hover:rotate-12 hover:scale-110"
                                    aria-label={`${name} Twitter`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.36a9.15 9.15 0 01-2.89 1.1 4.52 4.52 0 00-7.7 4.13A12.83 12.83 0 013 4.15a4.5 4.5 0 001.4 6.03 4.48 4.48 0 01-2.05-.57v.06a4.53 4.53 0 003.62 4.44 4.5 4.5 0 01-2.04.08 4.52 4.52 0 004.22 3.15A9 9 0 012 19a12.67 12.67 0 006.92 2.03c8.3 0 12.85-6.9 12.85-12.88 0-.2 0-.42-.02-.62A8.94 8.94 0 0023 3z" />
                                    </svg>
                                </a>
                            )}
                            {facebook && (
                                <a
                                    href={facebook}
                                    className="bg-blue-900 p-3 rounded-full text-white hover:bg-[rgba(230,0,120,1)] transition-all duration-300 transform hover:rotate-12 hover:scale-110"
                                    aria-label={`${name} Facebook`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22 12a10 10 0 10-11.5 9.87v-6.97H8v-3h2.5v-2.25c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.25.2 2.25.2v2.48h-1.26c-1.24 0-1.62.77-1.62 1.56V12H17l-.4 3h-2.1v6.97A10 10 0 0022 12z" />
                                    </svg>
                                </a>
                            )}
                            {insta && (
                                <a
                                    href={insta}
                                    className="bg-blue-900 p-3 rounded-full text-white hover:bg-[rgba(230,0,120,1)] transition-all duration-300 transform hover:rotate-12 hover:scale-110"
                                    aria-label={`${name} Instagram`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                                        <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                                    </svg>
                                </a>
                            )}
                        </div>


                        {/* Enhanced Text Content */}
                        <div className="text-center">
                            <h3 className="font-bold text-xl mb-2 text-gray-800 hover:text-[rgba(230,0,120,1)] transition-colors duration-300">
                                {name}
                            </h3>
                            <p className="text-sm font-semibold text-[rgba(230,0,120,1)] mb-3">
                                {specialty}
                            </p>


                            {/* Bio with Smooth Reveal */}
                            <div className={`overflow-hidden transition-all duration-500 ${hoveredCard === idx ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                                }`}>
                                <p className="text-sm text-gray-600 italic mt-2">
                                    {bio}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </section>


            <Banner />
        </div>
    );
}

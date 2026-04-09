import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import doctor1 from '../assets/girgesh.jpeg';
import doctor2 from '../assets/middle_doctor.jpg';
import doctor3 from '../assets/dr.jayant_guha.jpg';

export default function EyeDoctorsTeam() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const doctors = [
        {
            id: 1,
            name: "Dr Girjesh Kain",
            image: doctor1,
            specialty: "Cataract & Refractive Surgeon"
        },
        {
            id: 2,
            name: "Dr Ramesh Kumar",
            image: doctor2,
            specialty: "Glaucoma Surgeon"
        },
        {
            id: 3,
            name: "Dr Jayant Guha",
            image: doctor3,
            specialty: "Vitreoretinal Surgeon"
        },
    ];

    const itemsPerSlide = 4;
    const totalSlides = Math.ceil(doctors.length / itemsPerSlide);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

    const getCurrentDoctors = () => {
        const start = currentSlide * itemsPerSlide;
        return doctors.slice(start, start + itemsPerSlide);
    };

    return (
        <section ref={sectionRef} className="bg-gray-50 py-10 lg:py-14 px-6 lg:px-12 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* ── HEADER ───────────────────────────────────────────── */}
                <div
                    className={`text-center mb-8 transition-all duration-700 ease-out
                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <div className="inline-flex items-center gap-2 mb-3">
                        <span className="w-8 h-px bg-rose-800 inline-block" />
                        <p className="text-rose-800 font-semibold text-xs tracking-[0.2em] uppercase">
                            Meet Our Specialists
                        </p>
                        <span className="w-8 h-px bg-rose-800 inline-block" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 leading-snug mb-3">
                        Our Team of{' '}
                        <span className="text-rose-800">Eye Doctors</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-rose-800 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm leading-relaxed max-w-xl mx-auto">
                        Our specialists have more than a decade of experience. Patient comfort and well-being is our topmost priority.
                    </p>
                </div>

                {/* ── DOCTORS SLIDER ────────────────────────────────────── */}
                <div className="relative">

                    {/* Prev button */}
                    {totalSlides > 1 && (
                        <button
                            onClick={prevSlide}
                            disabled={currentSlide === 0}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
                                w-10 h-10 bg-white border border-rose-100 flex items-center justify-center
                                hover:bg-rose-800 hover:border-rose-800 group transition-all duration-300
                                disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
                        >
                            <ChevronLeft className="w-5 h-5 text-rose-800 group-hover:text-white transition-colors duration-300" />
                        </button>
                    )}

                    {/* Next button */}
                    {totalSlides > 1 && (
                        <button
                            onClick={nextSlide}
                            disabled={currentSlide === totalSlides - 1}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
                                w-10 h-10 bg-white border border-rose-100 flex items-center justify-center
                                hover:bg-rose-800 hover:border-rose-800 group transition-all duration-300
                                disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
                        >
                            <ChevronRight className="w-5 h-5 text-rose-800 group-hover:text-white transition-colors duration-300" />
                        </button>
                    )}

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200 px-0 sm:px-6">
                        {getCurrentDoctors().map((doctor, index) => (
                            <div
                                key={doctor.id}
                                className={`group relative bg-white overflow-hidden cursor-pointer
                                    transition-all duration-500 ease-out
                                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{ transitionDelay: `${index * 120 + 200}ms` }}
                            >
                                {/* Default subtle tint */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-50 via-white to-white z-0 group-hover:opacity-0 transition-opacity duration-500" />

                                {/* Hover fill */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-900 via-rose-800 to-pink-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />

                                {/* Image */}
                                <div className="relative z-10 overflow-hidden h-56 sm:h-64">
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {/* Image overlay on hover */}
                                    <div className="absolute inset-0 bg-rose-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                {/* Info */}
                                <div className="relative z-10 px-5 py-4 flex flex-col gap-0.5">
                                    {/* Divider */}
                                    <div className="w-6 h-0.5 bg-rose-800 group-hover:bg-white/50 group-hover:w-10 transition-all duration-300 mb-2" />

                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-white transition-colors duration-300 tracking-wide">
                                        {doctor.name}
                                    </h3>
                                    <p className="text-rose-800 group-hover:text-rose-200 text-xs font-semibold tracking-wider uppercase transition-colors duration-300">
                                        {doctor.specialty}
                                    </p>

                                    {/* View profile link */}
                                    <div className="inline-flex items-center gap-1.5 mt-2 text-rose-800 group-hover:text-white font-semibold text-xs tracking-widest uppercase transition-colors duration-300">
                                        <span>View Profile</span>
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                    </div>
                                </div>

                                {/* Corner accent */}
                                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-rose-100 group-hover:border-white/20 transition-colors duration-300 z-10" />
                            </div>
                        ))}
                    </div>

                    {/* Slide dots */}
                    {totalSlides > 1 && (
                        <div className="flex justify-center mt-8 gap-2">
                            {Array.from({ length: totalSlides }).map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`transition-all duration-300 rounded-full ${
                                        currentSlide === index
                                            ? 'w-7 h-2.5 bg-rose-800'
                                            : 'w-2.5 h-2.5 bg-gray-300 hover:bg-rose-300'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* ── CTA ──────────────────────────────────────────────── */}
                <div className="text-center mt-7">
                    <button
                        onClick={() => { navigate('/Specialist'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-900 to-pink-800 text-white font-semibold px-8 py-3.5 text-sm tracking-widest uppercase hover:from-pink-800 hover:to-rose-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-rose-900/20"
                    >
                        <span>View All Doctors</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                </div>

            </div>
        </section>
    );
}
import { ArrowRight, Phone, Shield, Clock, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import doctor3 from '../assets/dr.jayant_guha.jpg';

const HealthcareSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleNavigate = () => {
        navigate('/Appointment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const stats = [
        { icon: Users, value: '500+',  label: 'Happy Patients',     color: 'text-rose-800' },
        { icon: Clock, value: '15+',   label: 'Years Experience',   color: 'text-rose-800' },
        { icon: Shield, value: '24/7', label: 'Support Available',  color: 'text-rose-800' },
    ];

    return (
        <section className="bg-white overflow-hidden">

            {/* ── TOP ACCENT STRIP ─────────────────────────────────────── */}
            <div className="h-1 bg-gradient-to-r from-rose-900 via-pink-700 to-rose-800" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

                    {/* ── LEFT: Content ────────────────────────────────── */}
                    <div
                        className={`order-2 lg:order-1 space-y-8 transition-all duration-700 ease-out
                            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 border border-rose-200 bg-rose-50 px-4 py-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-700 animate-pulse inline-block" />
                            <span className="text-rose-800 text-xs font-semibold tracking-widest uppercase">
                                Trusted Healthcare Provider
                            </span>
                        </div>

                        {/* Heading */}
                        <div className="space-y-2">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                                Premium
                            </h1>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-rose-800">
                                Healthcare
                            </h1>
                            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-500 leading-tight">
                                For Everyone
                            </h2>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-0.5 bg-rose-800" />
                            <div className="w-3 h-0.5 bg-rose-300" />
                        </div>

                        {/* Description */}
                        <p className="text-gray-500 text-base leading-relaxed max-w-lg">
                            Experience compassionate, personalized medical care from our team of dedicated healthcare professionals.
                            We're committed to your wellbeing with cutting-edge treatments and genuine care.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-px bg-gray-100 border border-gray-100">
                            {stats.map((stat, i) => (
                                <div
                                    key={i}
                                    className="bg-white group hover:bg-gradient-to-b hover:from-white hover:to-rose-50 transition-colors duration-300 p-5 text-center"
                                    style={{ transitionDelay: `${i * 80}ms` }}
                                >
                                    <stat.icon className="w-4 h-4 text-rose-300 mx-auto mb-2 group-hover:text-rose-700 transition-colors duration-300" />
                                    <div className={`text-2xl sm:text-3xl font-black ${stat.color} leading-none mb-1`}>
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-400 text-xs font-medium tracking-wide">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            <button
                                onClick={handleNavigate}
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-900 to-pink-800 text-white font-semibold px-7 py-3.5 text-sm tracking-wide hover:from-pink-800 hover:to-rose-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-rose-900/20"
                            >
                                <span>Book Appointment</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </button>
                            <a
                                href="tel:+918006803111"
                                className="group inline-flex items-center gap-3 border border-rose-200 bg-rose-50 text-rose-800 font-semibold px-7 py-3.5 text-sm tracking-wide hover:bg-rose-100 transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                                <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                                <span>+91-8006803111</span>
                            </a>
                        </div>
                    </div>

                    {/* ── RIGHT: Image ──────────────────────────────────── */}
                    <div
                        className={`order-1 lg:order-2 flex justify-center transition-all duration-700 ease-out delay-200
                            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
                    >
                        <div className="relative w-full max-w-sm lg:max-w-md">

                            {/* Offset border frame */}
                            <div className="absolute -top-3 -right-3 w-full h-full border-2 border-rose-200 z-0" />

                            {/* Bottom-left rose fill block */}
                            <div className="absolute -bottom-3 -left-3 w-24 h-24 bg-rose-800 z-0" />

                            {/* Image */}
                            <div className="relative z-10 overflow-hidden border border-rose-100">
                                <img
                                    src={doctor3}
                                    alt="Dr. Jayanto Shekhar Guha"
                                    className="w-full aspect-[3/4] object-cover object-top hover:scale-105 transition-transform duration-700"
                                />

                                {/* Overlay name card */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-rose-900/90 to-transparent px-5 py-6">
                                    <p className="text-white font-bold text-base leading-tight">Dr. Jayanto Shekhar Guha</p>
                                    <p className="text-rose-200 text-xs mt-0.5 font-medium tracking-wide">Senior Eye Care Specialist</p>
                                </div>
                            </div>

                            {/* Floating experience badge */}
                            <div className="absolute -right-5 top-10 bg-white border border-rose-100 shadow-lg shadow-rose-100 px-4 py-3 z-20">
                                <div className="text-rose-800 font-black text-2xl leading-none">15+</div>
                                <div className="text-gray-400 text-xs font-medium mt-0.5">Years Exp.</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* ── BOTTOM ACCENT STRIP ──────────────────────────────────── */}
            <div className="h-px bg-gray-100" />
        </section>
    );
};

export default HealthcareSection;
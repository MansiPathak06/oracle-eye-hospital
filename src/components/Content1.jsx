import { Clock, Shield, HeartHandshake, Users, Stethoscope, Monitor, ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import middle_doctor from '../assets/middle_doctor.jpg';

export default function MedicalServices() {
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

    const handleNavigate = () => {
        navigate('/Appointment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const leftFeatures = [
        {
            icon: Clock,
            title: "24/7 Medical Consultation",
            description: "Our dedicated ophthalmologists are available round the clock to address emergencies, sudden vision problems, or urgent eye care needs."
        },
        {
            icon: HeartHandshake,
            title: "Healthcare Support",
            description: "From preventive eye check-ups to post-surgery care, we provide continuous healthcare support tailored to each patient's needs."
        },
        {
            icon: Users,
            title: "Industry Experts",
            description: "Our team consists of highly qualified eye specialists, surgeons, and consultants with decades of experience in advanced ophthalmic treatments."
        },
    ];

    const rightFeatures = [
        {
            icon: Shield,
            title: "Private & Secure",
            description: "Your medical data and personal details are always safe with us. We follow strict confidentiality and security standards in all services."
        },
        {
            icon: Stethoscope,
            title: "Specialist Access",
            description: "Whether it's cataract, glaucoma, or retina-related concerns, our doctors are accessible anytime to ensure timely diagnosis and treatment."
        },
        {
            icon: Monitor,
            title: "Online Sessions",
            description: "Can't visit the hospital? Book a video consultation with our eye experts and receive professional advice from the comfort of your home."
        },
    ];

    const FeatureItem = ({ icon: IconComp, title, description, delay = 0 }) => (
        <div
            className={`group flex items-start gap-4 transition-all duration-600 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {/* Icon */}
            <div className="flex-shrink-0 w-11 h-11 bg-rose-50 border border-rose-100 flex items-center justify-center group-hover:bg-rose-800 transition-colors duration-300">
                <IconComp className="w-5 h-5 text-rose-800 group-hover:text-white transition-colors duration-300" />
            </div>

            {/* Text */}
            <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-gray-900 tracking-wide leading-snug">
                    {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );

    return (
        <section ref={sectionRef} className="bg-white py-16 lg:py-24 px-6 lg:px-12 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* ── HEADER ───────────────────────────────────────────── */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-8 h-px bg-rose-800 inline-block" />
                        <p className="text-rose-800 font-semibold text-xs tracking-[0.2em] uppercase">
                            Core Features
                        </p>
                        <span className="w-8 h-px bg-rose-800 inline-block" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 leading-snug">
                        <span className="text-rose-800">Experience</span> In Multiple Medical Services
                    </h2>
                    <div className="w-12 h-0.5 bg-rose-800 mx-auto mt-4" />
                </div>

                {/* ── THREE-COLUMN LAYOUT ───────────────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 xl:gap-16 items-center">

                    {/* Left features */}
                    <div className="space-y-8 order-2 lg:order-1">
                        {leftFeatures.map((f, i) => (
                            <FeatureItem key={i} {...f} delay={i * 120} />
                        ))}
                    </div>

                    {/* Center image */}
                    <div className="flex justify-center order-1 lg:order-2">
                        <div
                            className={`relative transition-all duration-700 ease-out
                                ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                            style={{ transitionDelay: '200ms' }}
                        >
                            {/* Offset frame */}
                            <div className="absolute -top-3 -right-3 w-full h-full border-2 border-rose-200 z-0 rounded-full" />

                            {/* Rose block accent */}
                            <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-rose-800 z-0" />

                            {/* Image circle */}
                            <div className="relative z-10 w-64 h-88 sm:w-72 sm:h-96 lg:w-80 lg:h-[420px] rounded-full overflow-hidden border-4 border-white shadow-xl shadow-rose-100">
                                <img
                                    src={middle_doctor}
                                    alt="Medical specialist"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                                />
                                {/* Subtle rose overlay at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-rose-900/50 to-transparent" />
                            </div>

                            {/* Floating stat badge */}
                            <div className="absolute -right-4 top-12 bg-white border border-rose-100 shadow-lg px-4 py-3 z-20">
                                <div className="text-rose-800 font-black text-xl leading-none">15+</div>
                                <div className="text-gray-400 text-xs mt-0.5 font-medium">Years Exp.</div>
                            </div>

                            {/* Floating patients badge */}
                            <div className="absolute -left-4 bottom-16 bg-white border border-rose-100 shadow-lg px-4 py-3 z-20">
                                <div className="text-rose-800 font-black text-xl leading-none">500+</div>
                                <div className="text-gray-400 text-xs mt-0.5 font-medium">Patients</div>
                            </div>
                        </div>
                    </div>

                    {/* Right features */}
                    <div className="space-y-8 order-3">
                        {rightFeatures.map((f, i) => (
                            <FeatureItem key={i} {...f} delay={(i + 3) * 120} />
                        ))}
                    </div>
                </div>

                {/* ── CTA ──────────────────────────────────────────────── */}
                <div className="text-center mt-14">
                    <button
                        onClick={handleNavigate}
                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-900 to-pink-800 text-white font-semibold px-8 py-3.5 text-sm tracking-widest uppercase hover:from-pink-800 hover:to-rose-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-rose-900/20"
                    >
                        <span>Book an Appointment</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                </div>

            </div>
        </section>
    );
}
import { Eye, Baby, Zap, MessageCircle, ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Grid = () => {
    const [visibleCards, setVisibleCards] = useState([]);
    const cardRefs = useRef([]);
    const navigate = useNavigate();

    const services = [
        {
            icon: Eye,
            title: "Eye Care",
            description: "Enhancing your vision with world-class ophthalmic care. Advanced diagnostics and personalized treatment for every patient.",
            link: "/services"
        },
        {
            icon: Baby,
            title: "Children's Eye",
            description: "Specialized pediatric eye care for your child. Early detection and gentle treatment to protect their vision for life.",
            link: "/pediatriceyeservice"
        },
        {
            icon: Zap,
            title: "Lasik Surgery",
            description: "Freedom from glasses with precision laser correction. Safe, painless, and permanent vision restoration.",
            link: "/cornearefractive"
        },
        {
            icon: MessageCircle,
            title: "Free Consult",
            description: "Not sure where to start? Book a free consultation with our specialists and get expert guidance at no cost.",
            link: "/Appointment"
        }
    ];

    useEffect(() => {
        const observers = cardRefs.current.map((ref, index) => {
            if (!ref) return null;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            setVisibleCards(prev => [...new Set([...prev, index])]);
                        }, index * 120);
                    }
                },
                { threshold: 0.2 }
            );
            observer.observe(ref);
            return observer;
        });
        return () => observers.forEach(o => o && o.disconnect());
    }, []);

    return (
        <section className="bg-gray-50 py-16 lg:py-20 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">

                {/* ── GRID ─────────────────────────────────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
                    {services.map((service, index) => {
                        const IconComp = service.icon;
                        const isVisible = visibleCards.includes(index);
                        return (
                            <div
                                key={index}
                                ref={el => cardRefs.current[index] = el}
                                onClick={() => { navigate(service.link); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                className={`
                                    group relative bg-white overflow-hidden cursor-pointer
                                    transition-all duration-500 ease-out
                                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
                                `}
                            >
                                {/* Default subtle rose tint at bottom */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-50 via-white to-white z-0 group-hover:opacity-0 transition-opacity duration-500" />

                                {/* Hover fill — slides up */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-900 via-rose-800 to-pink-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />

                                {/* Top border accent */}
                                <div className="absolute top-0 left-0 right-0 h-0.5 bg-rose-100 group-hover:bg-white/30 transition-colors duration-300 z-10" />

                                {/* Content */}
                                <div className="relative z-10 p-7 flex flex-col gap-4">

                                    {/* Icon box */}
                                    <div className="w-12 h-12 bg-rose-50 group-hover:bg-white/15 flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                                        <IconComp className="w-5 h-5 text-rose-800 group-hover:text-white transition-colors duration-300" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-white transition-colors duration-300 tracking-wide">
                                        {service.title}
                                    </h3>

                                    {/* Divider */}
                                    <div className="w-6 h-0.5 bg-rose-800 group-hover:bg-white/50 group-hover:w-10 transition-all duration-300" />

                                    {/* Description */}
                                    <p className="text-gray-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-300">
                                        {service.description}
                                    </p>

                                    {/* CTA */}
                                    <div className="inline-flex items-center gap-1.5 text-rose-800 group-hover:text-white font-semibold text-xs tracking-widest uppercase transition-colors duration-300 mt-1">
                                        <span>Learn More</span>
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                    </div>
                                </div>

                                {/* Corner accent */}
                                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-rose-100 group-hover:border-white/20 transition-colors duration-300" />
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Grid;
import { Heart, Eye, Brain, Bone, Stethoscope, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

export default function ServicesAreas() {

    const [visibleCards, setVisibleCards] = useState([]);
    const cardRefs = useRef([]);

    const services = [
        {
            id: 1,
            icon: Heart,
            title: "CATARACT SERVICES",
            description: "Cataract is the clouding of the natural crystalline lens and typically occurs because of ageing, although other reasons..",
            link: "/cataractservice",
            address: "https://www.infocuseyecarenh.com/wp-content/uploads/2018/05/aee-44-e1527170646844.jpg"
        },
        {
            id: 2,
            icon: Eye,
            title: "GLAUCOMA SERVICES",
            description: "Glaucoma results from damage to the optic nerve. Usually the damage is from increased pressure in the eye..",
            link: "/glaucomaservice",
            address: "https://th.bing.com/th/id/OIP.AaWBBvRenaHQFq361LLDtQAAAA?w=223&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        },
        {
            id: 3,
            icon: Brain,
            title: "PEDIATRIC EYE SERVICES",
            description: "A Squint or Strabismus develops when the eye muscles do not work in a balanced way and the eyes do not move together correctly..",
            link: "/pediatriceyeservice",
            address: "https://www.bing.com/th/id/OIP.MdiOjYMKU0CxuZ0HysBKZwHaGK?w=242&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2"
        },
        {
            id: 4,
            icon: Bone,
            title: "VITREORETINAL SERVICES",
            description: "Diabetes is a leading cause of blindness in the world. It may lead to frequent fluctuations, floaters and spots in your vision..",
            link: "/vitreoretinacinic",
            address: "https://th.bing.com/th/id/OIP.3Z_jrUtorosTKbSrZj3O5wHaD4?w=278&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        },
        {
            id: 5,
            icon: Stethoscope,
            title: "CORNEAL & REFRACTIVE SERVICES",
            description: "The eye functions like a camera. Light rays entering the eye are focused by the cornea and the lens of the eye onto the..",
            link: "/cornearefractive",
            address: "https://th.bing.com/th/id/OIP.3Z_jrUtorosTKbSrZj3O5wHaD4?w=278&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        },
        {
            id: 6,
            icon: Activity,
            title: "COMPUTER VISION SYNDROME",
            description: "Computer vision syndrome (CVS) is a temporary eye vision problem resulting from focusing the eyes on a computer display..",
            link: "/computervisionsyndrome",
            address: "https://i.pinimg.com/736x/ab/6b/72/ab6b725a16f750a82ed16062f7903a8d.jpg"
        },
    ];

    useEffect(() => {
        const observers = cardRefs.current.map((ref, index) => {
            if (!ref) return null;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            setVisibleCards(prev => [...new Set([...prev, index])]);
                        }, index * 100);
                    }
                },
                { threshold: 0.15 }
            );
            observer.observe(ref);
            return observer;
        });
        return () => observers.forEach(o => o && o.disconnect());
    }, []);

    return (
        <section className="bg-white py-16 lg:py-24 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* ── HEADER ───────────────────────────────────────────────── */}
                <div className="text-center mb-14">
                    <p className="text-rose-800 font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                        Our Services
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 leading-snug">
                        We Serve In Different Areas For{' '}
                        <span className="text-rose-800">Our Patients</span>
                    </h2>
                    <div className="w-12 h-0.5 bg-rose-800 mx-auto mt-4" />
                </div>

                {/* ── SERVICES GRID ─────────────────────────────────────────── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
                    {services.map((service, index) => {
                        const IconComp = service.icon;
                        const isVisible = visibleCards.includes(index);
                        return (
                            <div
                                key={service.id}
                                ref={el => cardRefs.current[index] = el}
                                className={`
                                    group relative bg-white overflow-hidden cursor-pointer
                                    transition-all duration-500 ease-out
                                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                                `}
                            >
                                {/* Default subtle tint — always visible, light rose at bottom */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-50 via-white to-white z-0 group-hover:opacity-0 transition-opacity duration-500" />
                                {/* Hover fill layer — slides up from bottom */}
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-900 via-rose-800 to-pink-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />

                                {/* Left accent bar */}
                                <div className="absolute left-0 top-0 w-1 h-full bg-rose-800 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top z-20" />

                                {/* Card content */}
                                <div className="relative z-10 p-7 flex flex-col gap-4">

                                    {/* Top row: image + icon */}
                                    <div className="flex items-start gap-4">
                                        {/* Service image */}
                                        <div className="flex-shrink-0 w-16 h-16 overflow-hidden border border-gray-100 group-hover:border-white/20 transition-colors duration-300">
                                            <img
                                                src={service.address}
                                                alt={service.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>

                                        {/* Icon badge */}
                                        <div className="w-12 h-12 bg-rose-50 group-hover:bg-white/15 flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                                            <IconComp className="w-5 h-5 text-rose-800 group-hover:text-white transition-colors duration-300" />
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3
                                        className="text-sm font-bold text-gray-900 group-hover:text-white transition-colors duration-300 tracking-wide leading-snug uppercase"
                                    >
                                        {service.title}
                                    </h3>

                                    {/* Divider */}
                                    <div className="w-8 h-0.5 bg-rose-800 group-hover:bg-white/60 group-hover:w-12 transition-all duration-300" />

                                    {/* Description */}
                                    <p className="text-gray-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-300">
                                        {service.description}
                                    </p>

                                    {/* CTA */}
                                    <Link
                                        to={service.link}
                                        className="inline-flex items-center gap-2 mt-1 text-rose-800 group-hover:text-white font-bold text-xs tracking-widest uppercase transition-colors duration-300 self-start"
                                        onClick={e => e.stopPropagation()}
                                    >
                                        <span>View Services</span>
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                    </Link>
                                </div>

                                {/* Corner accent — bottom right */}
                                <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-rose-100 group-hover:border-white/20 transition-colors duration-300" />
                            </div>
                        );
                    })}
                </div>

                {/* ── BOTTOM CTA ────────────────────────────────────────────── */}
                <div className="mt-14 text-center">
                    <p className="text-gray-500 text-sm mb-5 uppercase tracking-widest font-medium">
                        Need a comprehensive eye check-up?
                    </p>
                    <Link
                        to="/Appointment"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-900 to-pink-800 text-white font-bold px-8 py-4 text-sm tracking-widest uppercase hover:from-pink-800 hover:to-rose-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-rose-900/25"
                    >
                        <span>Book Your Appointment</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
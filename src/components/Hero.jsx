import { Phone, ChevronLeft, ChevronRight, Eye, Award, Users, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../assets/Image.jpeg';

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    const slides = [
        {
            title: "SAY NO TO GLASSES",
            subtitle: "GET RID OF GLASSES THROUGH",
            highlight: "MICROINCISION",
            highlightColor: "CATARACT",
            action: "SURGERY",
            phone: "+91-8006803111",
            bgGradient: "from-rose-900 via-rose-800 to-pink-800",
            accentColor: "from-pink-400 to-rose-300",
            image: "/images/hero_image_1.png"
        },
        {
            title: "CLEAR VISION AWAITS",
            subtitle: "ADVANCED TECHNOLOGY FOR",
            highlight: "LASER EYE",
            highlightColor: "CORRECTION",
            action: "TREATMENT",
            phone: "+91-8006803111",
            bgGradient: "from-rose-900 via-pink-900 to-rose-800",
            accentColor: "from-rose-300 to-pink-300",
            image: "/images/hero_image_2.png"
        },
        {
            title: "PREMIUM CARE",
            subtitle: "WORLD CLASS FACILITIES FOR",
            highlight: "RETINAL",
            highlightColor: "SURGERY",
            action: "SERVICES",
            phone: "+91-8006803111",
            bgGradient: "from-pink-900 via-rose-800 to-rose-900",
            accentColor: "from-pink-300 to-rose-400",
            image: "/images/hero_image_3.png"
        }
    ];

    const stats = [
        { icon: Eye,   value: '25,000+', label: 'Surgeries Done' },
        { icon: Award, value: 'NABH',    label: 'Certified Hospital' },
        { icon: Users, value: '50,000+', label: 'Happy Patients' },
        { icon: Clock, value: '15+',     label: 'Years of Excellence' },
    ];

    useEffect(() => {
        setIsVisible(true);
    }, []);

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 3000);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 3000);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 3000);
    };

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/Appointment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleContact = () => {
        navigate('/Contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            {/* ── HERO SLIDER ──────────────────────────────────────────────── */}
            <div className="relative w-full h-[520px] sm:h-[560px] lg:h-[620px] overflow-hidden">

                {/* Slides */}
                <div
                    className="flex transition-transform duration-700 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {slides.map((slide, index) => (
                        <div
                            key={index}
                            className={`w-full h-full flex-shrink-0 bg-gradient-to-br ${slide.bgGradient} relative overflow-hidden`}
                        >
                            {/* Decorative rings */}
                            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
                            <div className="absolute -top-10 -right-10 w-60 h-60 rounded-full border border-white/10 pointer-events-none" />
                            <div className="absolute bottom-10 -left-16 w-56 h-56 rounded-full border border-white/10 pointer-events-none" />
                            <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-pink-300/60 rounded-full animate-pulse" />
                            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-white/30 rounded-full animate-pulse delay-700" />
                            <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-rose-300/70 rounded-full animate-pulse delay-1000" />

                            <div className="flex flex-col lg:flex-row h-full items-center max-w-7xl mx-auto px-6 lg:px-12">

                                {/* Content */}
                                <div className="flex-1 z-10 order-2 lg:order-1 text-center lg:text-left py-6 lg:py-0">
                                    {/* Top badge */}
                                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5">
                                        <span className="w-2 h-2 rounded-full bg-pink-300 animate-pulse inline-block" />
                                        <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">Oracle Eye Hospital</span>
                                    </div>

                                    <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight tracking-tight mb-3">
                                        {slide.title}
                                    </h1>
                                    <h2 className="text-base sm:text-lg lg:text-xl text-white/80 font-medium mb-4">
                                        {slide.subtitle}
                                    </h2>
                                    <div className="mb-6">
                                        <span className={`text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black bg-gradient-to-r ${slide.accentColor} bg-clip-text text-transparent`}>
                                            {slide.highlight}&nbsp;
                                        </span>
                                        <span className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white/90">
                                            {slide.highlightColor}
                                        </span>
                                        <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-white/70 mt-1">
                                            {slide.action}
                                        </span>
                                    </div>

                                    {/* Phone */}
                                    <a
                                        href={`tel:${slide.phone}`}
                                        className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 hover:border-white/40 rounded-full px-5 py-3 transition-all duration-300 group mb-6"
                                    >
                                        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                            <Phone className="w-4 h-4 text-white" />
                                        </span>
                                        <span className="text-lg font-bold text-white tracking-wide">{slide.phone}</span>
                                    </a>

                                    {/* CTA Buttons */}
                                    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                        <button
                                            onClick={handleNavigate}
                                            className="bg-white text-rose-800 font-bold px-7 py-3 rounded-full hover:bg-rose-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-black/20 text-sm"
                                        >
                                            Book Appointment
                                        </button>
                                        <button
                                            onClick={handleContact}
                                            className="border-2 border-white/50 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 text-sm"
                                        >
                                            Contact Us
                                        </button>
                                    </div>
                                </div>

                                {/* Image */}
                                <div className="flex-1 h-52 sm:h-64 lg:h-full relative order-1 lg:order-2">
                                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent via-transparent to-rose-900/30 z-10" />
                                    <img
                                        src={slide.image}
                                        alt="Medical professional"
                                        className="w-full h-full object-cover object-top lg:object-center"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 bg-white/15 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all duration-300 group z-20"
                >
                    <ChevronLeft className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 bg-white/15 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all duration-300 group z-20"
                >
                    <ChevronRight className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`transition-all duration-300 rounded-full ${
                                index === currentSlide
                                    ? 'w-7 h-2.5 bg-white'
                                    : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
                            }`}
                        />
                    ))}
                </div>

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10 z-20">
                    <div
                        className="h-full bg-gradient-to-r from-pink-400 to-rose-300 transition-all duration-300"
                        style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* ── STATS BAR ─────────────────────────────────────────────────── */}
            <div className="bg-gradient-to-r from-rose-900 to-pink-800 py-5 px-4">
                <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex items-center gap-3 justify-center lg:justify-start">
                            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                                <stat.icon className="w-5 h-5 text-pink-200" />
                            </div>
                            <div>
                                <div className="text-white font-black text-lg leading-tight">{stat.value}</div>
                                <div className="text-rose-200 text-xs font-medium">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── ABOUT / CONTENT SECTION ───────────────────────────────────── */}
            <div className="bg-gray-50 py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className={`flex flex-col lg:flex-row items-center gap-12 xl:gap-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

                        {/* ── LEFT: Image ───────────────────────────────────── */}
                        <div className="lg:w-5/12 flex justify-center w-full">
                            <div className="relative w-full max-w-sm lg:max-w-none">

                                {/* Decorative background blob */}
                                <div className="absolute -top-6 -left-6 w-72 h-72 rounded-full bg-rose-100 opacity-60 blur-2xl pointer-events-none" />
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-pink-100 opacity-60 blur-2xl pointer-events-none" />

                                {/* Border accent */}
                                <div className="absolute -top-3 -left-3 w-full h-full rounded-3xl border-2 border-rose-200 z-0" />

                                {/* Image card */}
                                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/60 border border-rose-100">
                                    <img
                                        src={Image}
                                        alt="Dr. Grijesh Kain"
                                        className="w-full object-cover aspect-[4/5] lg:aspect-auto lg:h-[540px]"
                                    />

                                    {/* Floating badge on image */}
                                    <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-rose-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-800 to-pink-700 flex items-center justify-center flex-shrink-0">
                                                <Eye className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-rose-900 text-sm leading-tight">Dr. Grijesh Kain</p>
                                                <p className="text-rose-600 text-xs">Chairman & Managing Director</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── RIGHT: Content ────────────────────────────────── */}
                        <div className="lg:w-7/12 space-y-7">

                            {/* Label */}
                            <div className="inline-flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-rose-800 rounded-full inline-block" />
                                <p className="text-rose-800 font-semibold text-sm tracking-widest uppercase">
                                    Welcome to Ophthalmology
                                </p>
                            </div>

                            {/* Heading */}
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                                WE PRESERVE, ENHANCE AND{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-800 to-pink-700">
                                    PROTECT YOUR VISION
                                </span>
                            </h1>

                            {/* Divider */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-1 rounded-full bg-gradient-to-r from-rose-800 to-pink-600" />
                                <div className="w-3 h-1 rounded-full bg-rose-300" />
                            </div>

                            {/* Description */}
                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p className="text-lg font-medium text-gray-700">
                                    Trusted ophthalmic care with world-class expertise, advanced technology,
                                    and compassionate treatment for patients of all ages.
                                </p>
                                <p className="text-base">
                                    <span className="font-semibold text-rose-800">We believe in high quality</span>{' '}
                                    patient care. Currently, we have highly skilled professionals to take care
                                    of our large patient base. We take pride in letting you know that we match
                                    our growing volume of work with improving quality.
                                </p>
                            </div>

                            {/* Feature pills */}
                            {/* <div className="flex flex-wrap gap-3">
                                {['Advanced Equipment', 'NABH Certified', 'Expert Surgeons', 'Painless Procedures'].map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium px-4 py-1.5 rounded-full"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-600 inline-block" />
                                        {tag}
                                    </span>
                                ))}
                            </div> */}

                            {/* Signature block */}
                            <div className="flex items-center gap-4 border-l-4 border-rose-800 pl-5 py-2">
                                <div>
                                    <p className="text-rose-800 text-2xl font-script font-semibold">Dr. Grijesh Kain</p>
                                    <p className="text-gray-500 text-sm mt-0.5">Chairman & Managing Director, Oracle Eye Hospital</p>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button
                                    onClick={handleNavigate}
                                    className="group relative overflow-hidden bg-gradient-to-r from-rose-900 to-pink-800 text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-rose-900/30 hover:shadow-rose-900/50 hover:scale-105 active:scale-95 transition-all duration-300 text-sm"
                                >
                                    <span className="relative z-10">Schedule Consultation</span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-pink-800 to-rose-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </button>
                                <button
                                    onClick={handleContact}
                                    className="border-2 border-rose-800 text-rose-800 font-bold px-8 py-3.5 rounded-full hover:bg-rose-50 hover:scale-105 active:scale-95 transition-all duration-300 text-sm"
                                >
                                    Get in Touch
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
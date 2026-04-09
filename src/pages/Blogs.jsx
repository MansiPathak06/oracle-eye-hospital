import { ArrowRight, Calendar } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BlogsPage() {
    const [visibleCards, setVisibleCards] = useState([]);
    const cardRefs = useRef([]);
    const navigate = useNavigate();

    const blogPosts = [
        {
            id: 1,
            date: "April 5, 2024",
            category: "Eye Health",
            title: "Effective Strategies to Reduce Eye Strain",
            image: "/images/article_image_2.png",
            alt: "Doctor consulting with elderly patient"
        },
        {
            id: 2,
            date: "April 12, 2024",
            category: "Surgery",
            title: "Expert Tips for a Faster Cataract Recovery",
            image: "/images/article_image_3.png",
            alt: "Doctor discussing with patient"
        },
        {
            id: 3,
            date: "April 18, 2024",
            category: "Wellness",
            title: "Managing Diabetic Eye Conditions for Optimal Health",
            image: "/images/article_image_1.png",
            alt: "Medical team in surgery"
        },
        {
            id: 4,
            date: "April 5, 2024",
            category: "Lifestyle",
            title: "How Screen Time Affects Your Vision Over Time",
            image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            alt: "Doctor consulting with elderly patient about healthy lifestyle"
        },
        {
            id: 5,
            date: "April 12, 2024",
            category: "Prevention",
            title: "Early Signs of Glaucoma You Should Never Ignore",
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            alt: "Doctor discussing treatment plan with patient"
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
                { threshold: 0.1 }
            );
            observer.observe(ref);
            return observer;
        });
        return () => observers.forEach(o => o && o.disconnect());
    }, []);

    return (
        <div className="min-h-screen bg-white">

            {/* ── HERO BANNER ────────────────────────────────────────────── */}
            <div className="bg-gradient-to-r from-rose-900 to-pink-800 h-72 flex justify-center items-center">
                <div className="flex justify-center items-center flex-col text-white text-center px-4">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">Blogs</h1>
                    <div className="flex justify-center items-center gap-3 text-sm font-medium text-white/70 uppercase tracking-widest">
                        <span
                            className="hover:text-white cursor-pointer transition-colors"
                            onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        >
                            Home
                        </span>
                        <span className="text-white/40">/</span>
                        <span className="text-white">Blogs</span>
                    </div>
                </div>
            </div>

            {/* ── CONTENT ────────────────────────────────────────────────── */}
            <section className="bg-gray-50 py-14 lg:py-20 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 mb-3">
                            <span className="w-8 h-px bg-rose-800 inline-block" />
                            <p className="text-rose-800 font-semibold text-xs tracking-[0.2em] uppercase">Our Blog</p>
                            <span className="w-8 h-px bg-rose-800 inline-block" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 leading-snug mb-3">
                            <span className="text-rose-800">Health Insights</span> From Experts
                        </h2>
                        <div className="w-12 h-0.5 bg-rose-800 mx-auto" />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
                        {blogPosts.map((post, index) => {
                            const isVisible = visibleCards.includes(index);
                            return (
                                <div
                                    key={post.id}
                                    ref={el => cardRefs.current[index] = el}
                                    className={`group relative bg-white overflow-hidden cursor-pointer
                                        transition-all duration-500 ease-out
                                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    {/* Image */}
                                    <div className="overflow-hidden h-48 sm:h-52 relative">
                                        <img
                                            src={post.image}
                                            alt={post.alt}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-rose-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>

                                    {/* Subtle default rose tint */}
                                    <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-rose-50 to-transparent z-0 group-hover:opacity-0 transition-opacity duration-400 pointer-events-none" />

                                    {/* Content */}
                                    <div className="relative z-10 px-5 py-5">
                                        <span className="inline-block bg-rose-50 border border-rose-100 text-rose-800 text-xs font-semibold px-3 py-0.5 tracking-wider uppercase mb-3">
                                            {post.category}
                                        </span>

                                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-rose-800 leading-snug mb-3 transition-colors duration-300">
                                            {post.title}
                                        </h3>

                                        <div className="w-6 h-0.5 bg-rose-100 group-hover:bg-rose-800 group-hover:w-10 transition-all duration-300 mb-3" />

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                                                <Calendar className="w-3 h-3" />
                                                <span>{post.date}</span>
                                            </div>
                                            <div className="inline-flex items-center gap-1 text-rose-800 text-xs font-semibold tracking-wider uppercase group-hover:gap-2 transition-all duration-300">
                                                <span>Read</span>
                                                <ArrowRight className="w-3 h-3" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Corner accent */}
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-rose-100 group-hover:border-rose-300 transition-colors duration-300 z-10" />
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>
        </div>
    );
}
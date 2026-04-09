import { Star } from 'lucide-react';
import Banner from '../components/Banner';
import interior1 from '../assets/interior1.jpg';
import interior2 from '../assets/interior2.jpg';
import interior3 from '../assets/interior3.jpg';


// ─── ACHIEVEMENT IMAGES ───────────────────────────────────────────────────────
import achievement2 from '../assets/achievement_1.jpg'
import achievement1 from '../assets/achievement_2.jpg'
import achievement3 from '../assets/achievement_3.jpg'
import achievement4 from '../assets/achievement_4.jpg'

// ─── HERO / FEATURED IMAGE ────────────────────────────────────────────────────
import image_logo from '../assets/image_1.jpg'

// ─── LATEST UPDATES / STORIES IMAGES ─────────────────────────────────────────
import stories1 from '../assets/image_2.jpg'
import stories2 from '../assets/image_4.jpg'
import stories3 from '../assets/image_3.webp'
import stories4 from '../assets/image_5.webp'

// ─── HOSPITAL INTERIOR IMAGES ─────────────────────────────────────────────────
// 📌 ADD YOUR INTERIOR IMAGES HERE — place files in src/assets/
// import interior1 from '../assets/interior_1.jpg'
// import interior2 from '../assets/interior_2.jpg'
// import interior3 from '../assets/interior_3.jpg'
// import interior4 from '../assets/interior_4.jpg'
// import interior5 from '../assets/interior_5.jpg'
// import interior6 from '../assets/interior_6.jpg'

// ─── HERO GRID IMAGES (top 4-image grid) ──────────────────────────────────────
// 📌 OPTIONAL: Replace these 4 URLs with your own imported images (e.g. interior1)
const heroImages = [
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA5otzwwSZnNva6KyiCbAVmKq4OrJezkzs5g&s",
        alt: "Oracle Eye Hospital Advanced Equipment",
        className: "w-full h-48 rounded-2xl object-cover"
    },
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkRVS928Qq6DXZzuzV-_Px8NpJfVZRw4Hpmw&s",
        alt: "Oracle Eye Hospital Awards",
        className: "h-32 rounded-2xl w-full object-cover"
    },
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRBbxHr3jkyoFmYJpl3cv84-pWzaFM-jkOj8BiNqJvgoY4sauSXLI1cm1v2cx7g6MYa8I&usqp=CAU",
        alt: "Oracle Eye Hospital Facilities",
        className: "h-56 w-full rounded-2xl object-cover"
    },
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdoPt3uAVRi8qt5nP-CMqbJxay9zrgNfq6XLrByvhDkULz5FrMyKdY8G4AADnhIx8Sm1k&usqp=CAU",
        alt: "Oracle Eye Hospital Team",
        className: "h-24 rounded-2xl w-full overflow-hidden object-cover"
    },
];

export default function TravelGallery() {

    const achievements = [
        { name: 'NABH Certification Achievement', location: 'Quality Excellence', image: achievement1 },
        { name: 'Advanced Cataract Surgery Unit', location: 'Modern Equipment', image: achievement2 },
        { name: 'Pediatric Eye Care Center', location: 'Specialized Care', image: achievement3 },
        { name: 'Glaucoma Treatment Excellence', location: 'Expert Care', image: achievement4 }
    ];

    const stories = [
        {
            title: 'Oracle Eye Hospital Achieves NABH Certification: Setting New Standards in Eye Care',
            category: 'Hospital News',
            date: 'Oct 2025',
            image: stories1
        },
        {
            title: 'Dr. Girjesh Kain Introduces Latest Phacoemulsification Technology at Oracle Eye Hospital',
            category: 'Medical Innovation',
            date: 'Sep 2025',
            image: stories2
        },
        {
            title: 'Oracle Eye Hospital Expands Services with New Vitreoretinal Department',
            category: 'Facility Expansion',
            date: 'Aug 2025',
            image: stories3
        },
        {
            title: 'Community Eye Health Camp: Oracle Eye Hospital Serves 500+ Patients in Rural Areas',
            category: 'Community Service',
            date: 'Jul 2025',
            image: stories4
        }
    ];

    // ─── INTERIOR IMAGES ARRAY ────────────────────────────────────────────────
    // 📌 STEP 1: Uncomment imports above (interior1 to interior6)
    // 📌 STEP 2: Replace the placeholder src strings below with your imported variables
    //            e.g. { src: interior1, alt: 'Reception Area' }
    const interiorImages = [
        { src: interior1, alt: 'Eye Examination Room', label: 'Eye Examination Room' },
        { src: interior2, alt: 'Advanced Eye Testing Room', label: 'Advanced Eye Testing Room' },
        { src: interior3, alt: 'Waiting & Consultation Area', label: 'Waiting & Consultation Area' },
        // { src: null, alt: 'Consultation Room', label: 'Consultation Room' },
        // { src: null, alt: 'Diagnostic Lab', label: 'Diagnostic Lab' },
        // { src: null, alt: 'Patient Ward', label: 'Patient Ward' },
    ];

    // ─── VIDEOS ARRAY ─────────────────────────────────────────────────────────
    // 📌 To add MORE videos: copy one of the objects below and paste a new YouTube embed URL
    const videos = [
        {
            src: "https://www.youtube.com/embed/H3qZrXrhf7k?si=3hr87XiSQcEr-SnX",
            title: "Oracle Eye Hospital - Advanced Cataract Surgery",
            description: "Experience our state-of-the-art phacoemulsification technology and patient care"
        },
        {
            src: "https://www.youtube.com/embed/KcbF_B9ewFA?si=b19wuIKXbMdqb0ba",
            title: "Oracle Eye Hospital - Retinal Treatment Excellence",
            description: "Advanced vitreoretinal surgery and treatment for complex retinal conditions"
        },
        {
            src: "https://www.youtube.com/embed/zMxLklOuN5U?si=QDMHm0M_PLmgsrD-",
            title: "Oracle Eye Hospital - Comprehensive Glaucoma Management",
            description: "Early detection and advanced treatment options for glaucoma patients"
        },
        // 📌 ADD NEW VIDEOS HERE — just copy the block above and change the src and title
        // {
        //     src: "https://www.youtube.com/embed/YOUR_VIDEO_ID",
        //     title: "Your Video Title",
        //     description: "Short description of the video"
        // },
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* ── PAGE HEADER ─────────────────────────────────────────────── */}
            <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-15'>
                <div className='uppercase flex justify-center items-center flex-col text-white'>
                    <h1 className='text-4xl lg:text-6xl md:text-5xl font-bold mb-8'>Gallery</h1>
                    <div className='flex justify-center items-center gap-3 font-medium'>
                        <p>Home</p>
                        <span>/</span>
                        <p>Gallery</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">

                {/* ── HERO SECTION ──────────────────────────────────────────── */}
                {/* 📌 HERO GRID: To use your own photos, update the heroImages array at the top of this file */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                    <div className="space-y-6 mb-12">
                        <h1 className="text-3xl md:text-5xl font-medium leading-tight uppercase">
                            Discover Oracle<br />
                            Eye Hospital's <span className="text-[rgba(0,150,200,1)]">Vision</span><br />
                            <span className="text-[rgba(0,150,200,1)]">Excellence</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Experience world-class eye care at Oracle Eye Hospital, Moradabad's
                            premier super specialty eye care center. From advanced cataract surgery
                            to comprehensive diabetic eye care, discover our journey of excellence
                            in vision restoration and eye health preservation.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div className="bg-gray-200 rounded-2xl h-48 flex items-center justify-center overflow-hidden">
                                <img src={heroImages[0].src} alt={heroImages[0].alt} className={heroImages[0].className} />
                            </div>
                            <div className="bg-gray-200 rounded-2xl h-32 flex items-center justify-center overflow-hidden">
                                <img src={heroImages[1].src} alt={heroImages[1].alt} className={heroImages[1].className} />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gray-200 rounded-2xl h-56 flex items-center justify-center overflow-hidden">
                                <img src={heroImages[2].src} alt={heroImages[2].alt} className={heroImages[2].className} />
                            </div>
                            <div className="bg-gray-200 rounded-2xl h-24 flex items-center justify-center overflow-hidden">
                                <img src={heroImages[3].src} alt={heroImages[3].alt} className={heroImages[3].className} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── HOSPITAL ACHIEVEMENTS ─────────────────────────────────── */}
                <section className="mb-16">
                    <h2 className="text-3xl lg:text-5xl md:text-4xl font-medium mb-18 text-center uppercase">
                        Our <span className='text-[rgba(0,150,200,1)]'>Achievements</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="bg-gray-200 rounded-2xl h-64 mb-3 flex items-center justify-center overflow-hidden">
                                    <img src={achievement.image} alt={achievement.name} className='h-64 w-full rounded-2xl object-cover' />
                                </div>
                                <h3 className="font-semibold text-lg group-hover:text-gray-600">
                                    {achievement.name}
                                </h3>
                                <p className="text-[rgba(0,150,200,1)]">{achievement.location}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── OUR FACILITY (HOSPITAL INTERIOR IMAGES) ───────────────── */}
                {/* 📌 This is the NEW section for interior images.
                        Once you add your images to the interiorImages array above,
                        the gray placeholder boxes below will be replaced automatically. */}
                <section className="mb-16">
                    <h2 className="text-3xl lg:text-5xl md:text-4xl font-medium mb-8 text-center uppercase">
                        Our <span className='text-[rgba(0,150,200,1)]'>Facility</span>
                    </h2>
                    <p className="text-center text-gray-500 mb-10 text-lg">
                        A glimpse inside Oracle Eye Hospital — modern infrastructure built for your comfort and care.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {interiorImages.map((img, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="bg-gray-200 rounded-2xl h-56 overflow-hidden flex items-center justify-center">
                                    {img.src ? (
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            className="w-full h-56 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        // 📌 Placeholder shown until you add real images
                                        <div className="flex flex-col items-center justify-center text-gray-400 gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9.75L12 4l9 5.75V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.75z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 21V12h6v9" />
                                            </svg>
                                            <span className="text-sm font-medium">{img.label}</span>
                                            <span className="text-xs">Add image</span>
                                        </div>
                                    )}
                                </div>
                                <p className="mt-3 font-semibold text-gray-700 group-hover:text-[rgba(0,150,200,1)] transition-colors">
                                    {img.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── LATEST HOSPITAL NEWS ──────────────────────────────────── */}
                <section className="mb-16">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl lg:text-5xl md:text-4xl font-medium uppercase">
                            Latest <span className='text-[rgba(0,150,200,1)]'>Updates</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Featured Story */}
                        <div className="lg:col-span-1">
                            <div className="bg-gray-200 rounded-2xl h-80 mb-4 flex items-center justify-center overflow-hidden">
                                <img src={image_logo} alt="Oracle Eye Hospital Featured News" className="w-full h-full object-cover rounded-2xl" />
                            </div>
                            <div className="text-sm text-gray-500 mb-2">{stories[0].category}</div>
                            <h3 className="text-xl font-bold mb-2 hover:text-gray-600 cursor-pointer">
                                {stories[0].title}
                            </h3>
                            <p className="text-sm text-[rgba(0,150,200,1)]">{stories[0].date} • 4 min read</p>
                            <p className="text-gray-600 mt-3 leading-relaxed">
                                Oracle Eye Hospital achieves NABH certification, marking a significant
                                milestone in our commitment to providing world-class eye care services.
                                This recognition validates our dedication to patient safety and quality healthcare.
                            </p>
                        </div>

                        {/* Other Stories */}
                        <div className="lg:col-span-2 space-y-6">
                            {stories.map((story, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="bg-gray-200 rounded-lg w-24 h-20 flex-shrink-0 flex items-center justify-center overflow-hidden">
                                        <img src={story.image} alt={story.title} className='h-20 w-24 rounded-lg object-cover' />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm text-gray-500 mb-1">{story.category}</div>
                                        <h4 className="font-semibold hover:text-gray-600 cursor-pointer mb-1">
                                            {story.title}
                                        </h4>
                                        <p className="text-sm text-gray-500">{story.date} • 4 min read</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── PATIENT TESTIMONIALS ──────────────────────────────────── */}
                <section className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-medium lg:text-5xl mb-8 uppercase">
                        Patient <span className='text-[rgba(0,150,200,1)]'>Testimonials</span>
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Review */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex-shrink-0 flex items-center justify-center">
                                    <span className="text-blue-600 font-semibold">RS</span>
                                </div>
                                <div>
                                    <div className="font-semibold">Ravi Sharma</div>
                                    <div className="text-sm text-gray-500">Cataract Surgery Patient</div>
                                    <div className="flex mt-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 mt-3 leading-relaxed">
                                        Dr. Girjesh Kain and the entire team at Oracle Eye Hospital provided
                                        exceptional care during my cataract surgery. The modern facilities,
                                        advanced equipment, and personalized attention made my experience
                                        comfortable and successful. My vision has been completely restored,
                                        and I'm grateful for their expertise. Highly recommend Oracle Eye
                                        Hospital for anyone seeking quality eye care in Moradabad.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* First Video */}
                        <div className="space-y-4">
                            <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center overflow-hidden">
                                <iframe
                                    src={videos[0].src}
                                    title={videos[0].title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className='rounded-2xl h-64 w-full'
                                />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{videos[0].title}</h3>
                                <p className="text-gray-600 text-sm mt-1">{videos[0].description}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── HOSPITAL VIDEOS ───────────────────────────────────────── */}
                {/* 📌 All videos (including new ones) are managed in the `videos` array at the top.
                        Just add a new object there and it will automatically appear here. */}
                <section className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-medium lg:text-5xl mb-8 uppercase">
                        Our <span className='text-[rgba(0,150,200,1)]'>Videos</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {videos.map((video, index) => (
                            <div key={index} className="space-y-4">
                                <div className="bg-gray-200 rounded-2xl h-56 flex items-center justify-center overflow-hidden">
                                    <iframe
                                        src={video.src}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                        className='rounded-2xl h-56 w-full'
                                    />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{video.title}</h3>
                                    <p className="text-gray-600 text-sm mt-1">{video.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            <Banner />
        </div>
    );
}


import { NavLink } from 'react-router-dom';
import CompuerImage from '../assets/computer-vision-syndrome.jpg'

const Computervisionsyndrome = () => {
    return (
        <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <h1 className="text-3xl font-medium text-gray-900 mb-2">
                                COMPUTER <span className="text-pink-600">VISION SYNDROME</span>
                            </h1>

                            {/* Hero Image */}
                            <div className="mb-8 mt-6">
                                <img
                                    src={CompuerImage}
                                    alt="Computer Vision Syndrome"
                                    className="w-full h-80 object-cover rounded-lg"
                                />
                            </div>

                            {/* Introduction */}
                            <p className="text-gray-700 text-base leading-relaxed mb-8">
                                Computer vision syndrome (CVS) is a temporary eye strain problem resulting from focusing the eyes on a computer display for protracted, uninterrupted periods of time.
                            </p>

                            <p className="text-gray-700 text-base leading-relaxed mb-8">
                                Different problems encountered after prolonged use of computers. You can have some of these problems:
                            </p>

                            {/* Symptoms List */}
                            <div className="mb-10">
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Headache</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Red Eyes</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Nausea</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Comfort eye discomfort</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Neck ache and backache</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Dry eyes</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Blurred vision</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Shoulders & focusing the back of your eyes</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Dry & scratched eyes</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Excessive tearing</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Difficulty focusing</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Changes in color perception</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Double Vision</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Reasons for CVS */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Reasons for CVS</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Blinking is reduced during computer use, which rate decreases for a decade. TV compared. Generally speaking requires front distance of at blinking an average of 13 blinks per minute, this eye is more blinking 3 blinks per minutes.
                                </p>
                            </div>

                            {/* Prevention is better than cure for CVS */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Prevention is better than cure for CVS</h2>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Take a break every 20 minutes for 20 seconds and focus to somewhere until your eyes</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Place reference to typing material close to the computer screens</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Blink frequently</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Visual breaks: a good rule of thumb is 20-20-20 rule: whenever, have 20 feet away for 20 seconds</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">If you have glasses, a pair of which has been designed to work for the on the computer, it's not a complete necessity</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Place the screen 16 to 26 inches away from your eyes and the screen should be 10-20 degrees below eye level</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Install a screen position behind your computer to reduce overhead glare</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Keep the room lights from hitting off of the work</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Use a document holder in this case you can rest your eyes without straining</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Use proper chairs keep the head straight and the screen with the monitor screen and is might be slight distance from the</span>
                                    </li>
                                </ul>

                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">If your computers are worse of your sight to collar reading, make an appointment to see your eye care professional.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Wear the right computer glasses or cloud on the number of the computer increase to About 20 degrees below eye level.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Check that to remain computers and television, many have to remain bright enough to be manageable for television.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Choose screens that are HR and clean. A machine that you can adjust at also helpful.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Make color blends for the computer which software to our problems screen the screen remains but eye related strainers of the</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Make time for those that are hurt, you can make for better lighting.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Adjustable chair</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Reducing your eyes */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Reducing your eyes</h2>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Redefining the way the world looks at you</h3>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    We're seeing an increase in the number of people with young adults. Hypermetropic power treatments called Multifocal used mostly for correction of defective entire of the eyes. They offer a more arthritis spectacles free life. greater cosmetic visual quality. Easiest. Unlike children, who are unlikely of the way they want contact lens to the computer systems.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    In children, young people, the children have an immediate consideration range of the blood. Contact lenses, contact lens, cold, thinking and decreasing the costly people from before of eyerope areas. In complex optical surface and in poor eyecare.
                                </p>
                            </div>

                            {/* Oculoplasty & facial aesthetics */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Oculoplasty & facial aesthetics</h2>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Centre for Sight Harvest Post Age</h3>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Centre the point surgery of oculoplasty is the branch of ophthalmology that involves not only with the diseases of the eye, ear vision functions, structures around the eyes free eyelids, eyebrows and well with the mid to late, which is what it is.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    As an result, it's a surgical cosmetic, reconstructive, and functional surgery for the eyelids and face cavity areas.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Oracle features offers comprehensive state-of-the-art services for cosmetic procedures for the eyes and face. Our experienced Oculoplasty and Facial cosmetic surgeons combine their in-depth knowledge of ophthalmology with the expertise in cosmetic and surgery to help reconstruct and enhance your facial features and achieving use of advanced techniques and cutting.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6">Our Services</h3>
                            <nav className="space-y-2">
                                <NavLink
                                    to="/cataractservice"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Cataract Services
                                </NavLink>
                                <NavLink
                                    to="/glaucomaservice"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Glaucoma Services
                                </NavLink>
                                <NavLink
                                    to="/vitreoretinacinic"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Vitreo retinal Services
                                </NavLink>
                                <NavLink
                                    to="/cornearefractive"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Corneal & Refractive Services
                                </NavLink>
                                <NavLink
                                    to="/pediatriceyeservice"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Pediatric Eye Services
                                </NavLink>
                                <NavLink
                                    to="/computervisionsyndrome"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "flex items-center px-4 py-3 text-pink-600 bg-pink-50 rounded-lg border-l-4 border-pink-600 font-medium"
                                            : "flex items-center px-4 py-3 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors duration-200"
                                    }
                                >
                                    Computer Vision Syndrome
                                </NavLink>
                            </nav>
                        </div>
                    </div>

                </div>
            </div>
        </div>

    );
};

export default Computervisionsyndrome;
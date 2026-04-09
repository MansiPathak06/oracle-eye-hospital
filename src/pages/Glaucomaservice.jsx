

import { NavLink } from 'react-router-dom';
import GlaucomaImage from '../assets/glaucoma-services.jpg'

const Glaucomaservice = () => {
    return (
        <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <h1 className="text-3xl font-medium text-gray-900 mb-2">
                                GLAUCOMA <span className="text-pink-600">SERVICES</span>
                            </h1>

                            {/* Hero Image */}
                            <div className="mb-8 mt-6">
                                <img
                                    src={GlaucomaImage}
                                    alt="Glaucoma Services - Professional Eye Examination"
                                    className="w-full h-80 object-cover rounded-lg"
                                />
                            </div>

                            {/* What is Glaucoma */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">What is Glaucoma?</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Glaucoma is a group of eye diseases that damage the optic nerve, usually caused by increased pressure in the eye. The
                                    optic nerve sends visual information from your eye to your brain. When the optic nerve is damaged, you can lose your vision.
                                </p>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Generally, glaucoma affects both eyes and often has a genetic component. In most types of glaucoma, vision loss occurs
                                    so gradually that you may not notice a change in vision until the condition is at an advanced stage. Acute angle-closure
                                    glaucoma is a medical emergency that requires immediate treatment. Secondary glaucoma is usually associated with another
                                    eye disease or abnormality. While most glaucoma cannot be cured, it can be treated effectively through medication, laser
                                    treatment, or surgery.
                                </p>
                            </div>

                            {/* Types of Glaucoma */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Types of Glaucoma</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    The two main categories are open-angle glaucoma and angle-closure glaucoma (also called narrow-angle glaucoma).
                                    In angle-closure glaucoma, the drainage angle formed by the cornea and iris closes or becomes blocked. Many people
                                    with angle-closure glaucoma develop it slowly (chronic angle-closure glaucoma), but in some cases, it may happen
                                    suddenly (acute angle-closure glaucoma), which is considered a medical emergency.
                                </p>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    In open-angle glaucoma, the drainage canals become blocked gradually, causing pressure to build up inside the eye.
                                    The drainage angle remains open, but the aqueous humor flows out too slowly.
                                </p>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Variations of open-angle glaucoma include primary open-angle glaucoma (POAG), normal-tension glaucoma (NTG),
                                    pigmentary glaucoma, pseudoexfoliative glaucoma, secondary glaucoma, and congenital glaucoma.
                                </p>
                            </div>

                            {/* Glaucoma Symptoms */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Glaucoma Symptoms</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Glaucoma is known as the "silent thief of sight" because most types typically cause no pain and produce no
                                    symptoms until noticeable vision loss occurs. For this reason, glaucoma often progresses undetected until the optic
                                    nerve has been irreversibly damaged, with varying degrees of permanent vision loss.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    However, there are several types of glaucoma, and symptoms vary by type and severity of the condition:
                                </p>

                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Open-angle glaucoma begins with patchy blind spots, usually in your peripheral vision</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Severe eye pain or forehead pain (in acute cases)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Redness of the eye</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Decreased or cloudy vision</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Nausea and vomiting (in acute cases)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Tunnel vision in the advanced stages</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Halos around lights</span>
                                    </li>
                                </ul>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    If you experience sudden onset of these symptoms, especially severe eye pain, seek immediate emergency medical care
                                    to prevent severe and complete vision loss. If you have glaucoma in one eye, stay on your treatment schedule and get
                                    regular checkups, as you are at higher risk of developing glaucoma in your other eye.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Narrow-angle and acute angle-closure glaucoma involve a sudden increase in eye pressure. If you experience these
                                    symptoms, visit the emergency room immediately for prompt evaluation and treatment.
                                </p>
                            </div>

                            {/* How is Glaucoma diagnosed */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">How is Glaucoma Diagnosed?</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Since glaucoma often has no early symptoms, regular comprehensive eye examinations are crucial for early detection.
                                    The diagnosis of glaucoma involves a comprehensive eye examination that includes dilating the pupils to examine
                                    the internal structures of the eye.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    During the examination, your eye doctor will check the front structures of the eye, including the drainage area
                                    where fluid leaves the eye. Eye pressure is measured using a tonometer, and if results are abnormal, additional
                                    testing may be performed. Optical coherence tomography (OCT) provides detailed images of the optic nerve and
                                    retinal nerve fiber layer.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    The doctor may also perform gonioscopy, which uses a special lens to examine the drainage angle of the eye to
                                    determine if it's open or blocked. Visual field testing checks for blind spots in your peripheral vision that
                                    may indicate glaucoma damage.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Additional tests may include pachymetry to measure corneal thickness, optic nerve photography, and regular
                                    monitoring to track any progression of the disease. Early detection through regular eye exams is essential
                                    for preventing vision loss from glaucoma.
                                </p>
                            </div>

                            {/* Our Glaucoma Services */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Our Glaucoma Care Services</h2>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Comprehensive glaucoma screening and diagnosis</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Intraocular pressure monitoring and management</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Advanced visual field testing</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Optical coherence tomography (OCT) imaging</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Medical management with prescription eye drops</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Laser treatment procedures</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Surgical intervention when necessary</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Regular monitoring and follow-up care</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Why Choose Our Glaucoma Services */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Why Choose Our Glaucoma Services?</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Our experienced ophthalmologists specialize in the early detection, diagnosis, and comprehensive management of glaucoma.
                                    We use state-of-the-art diagnostic equipment and the latest treatment techniques to help preserve your vision.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Early detection and treatment are crucial in managing glaucoma effectively. Our team is committed to providing
                                    personalized care plans tailored to each patient's specific type and stage of glaucoma, ensuring the best possible
                                    outcomes for vision preservation.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    We believe in patient education and will work closely with you to understand your condition, treatment options, and
                                    the importance of regular monitoring to maintain your eye health and quality of life.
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

export default Glaucomaservice;

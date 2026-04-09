

import { NavLink } from 'react-router-dom';
import pediaImage from '../assets/pediatric-eye-services.jpg'

const Pediatriceyeservice = () => {
    return (
        <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <h1 className="text-3xl font-medium text-gray-900 mb-2">
                                PEDIATRIC <span className="text-pink-600">EYE SERVICES</span>
                            </h1>

                            {/* Hero Image with Eye Examination Equipment */}
                            <div className="mb-8 mt-6">
                                <img
                                    src={pediaImage}
                                    alt="Pediatric Eye Services - Child Eye Examination"
                                    className="w-full h-80 object-cover rounded-lg"
                                />
                            </div>

                            {/* Specialists in Squint and Lazy Eye Syndrome */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Specialists in Squint and Lazy Eye Syndrome</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    A Squint or 'Strabismus' develops when the two muscles (that do not work in a balanced way and the eyes do not move
                                    together correctly. This loss of coordination between the muscles of the two eyes leads to misalignment, blindly eyes
                                    move in parallel directions. But, in case of squint, also, known as crossed eyes, one eye points in the direction and
                                    the person is looking and the other eye turns inwards, outwards, upwards or downwards. This condition is more
                                    common in children than in adults.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    The squinting eye is used less often and the brain tends to neglect the image from that eye. In children, this may lead to
                                    Amblyopia (Lazy Eye). Moreover, constant squint reduces the development of binocularity and depth perception which
                                    are required for various activities like driving, sports etc.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Squint does not correct on its own. Treatment of squint should begin as early as possible. The eye specialist is the best
                                    judge and will advise you the correct treatment. The earlier the treatment begins, greater are the chances of
                                    improvement.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Squint treatment for children include muscle exercises, use of prisms in spectacles and surgery to correct squint.
                                    Amblyopia therapy may also be required in cases with lazy eye.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    In order to improve vision, the weakened muscles in the affected eye or eyes must be put to work. Several Squint
                                    treatment techniques may be used alone or in combination depending on the type, severity and cause of strabismus
                                    including – Eyeglasses or contact lenses may help people who have crossed eyes due to an uncorrected farsightedness.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Such issues needs utmost attention and treatment at the earliest and our world class facility offers the best technology
                                    available for your child's eye care needs like paediatric eye care services which include evaluation to assess and
                                    diagnose vision problems, visual evaluation in children with multiple congenital anomalies, evaluation and treatment
                                    of adult eye-sight and surgical and nonsurgical treatment of strabismus.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    At Oracle Eyecare, we understand that your little one sees differently. That's why we have eye specialists who are
                                    trained in Paediatric eye care so that your child gets nothing less than the most specialized care.
                                </p>
                            </div>

                            {/* Key Services List */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Our Pediatric Eye Care Services</h2>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Comprehensive eye examination for children</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Squint (Strabismus) evaluation and treatment</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Amblyopia (Lazy Eye) diagnosis and therapy</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Pediatric refractive error correction</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Congenital eye disorder evaluation</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Muscle exercises and vision therapy</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Surgical correction of eye alignment</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Specialized pediatric eye care consultation</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Why Choose Our Pediatric Services */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Why Choose Our Pediatric Eye Services?</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Our specialized pediatric eye care team understands that children require a different approach to eye care. We create a
                                    comfortable, child-friendly environment where your little ones feel safe and at ease during their examination.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    Early detection and treatment of eye problems in children is crucial for their visual development and overall quality of life.
                                    Our experienced pediatric ophthalmologists use the latest diagnostic equipment and treatment techniques specifically
                                    designed for children.
                                </p>

                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    We believe every child deserves the best possible vision care, and we're committed to providing comprehensive,
                                    compassionate, and expert pediatric eye care services to help your child see the world clearly.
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
                                    to="/Pediatriceyeservice"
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

export default Pediatriceyeservice;
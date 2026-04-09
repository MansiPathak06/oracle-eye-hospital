import { NavLink } from 'react-router-dom';
import CataractImage from '../assets/cataract-services.jpg'


const Cataractservice = () => {
    return (
        <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <h1 className="text-3xl font-medium text-gray-900 mb-2">
                                CATARACT <span className="text-pink-600">SERVICES</span>
                            </h1>

                            {/* Hero Image */}
                            <div className="mb-8 mt-6">
                                <img
                                    src={CataractImage}
                                    alt="Cataract Surgery"
                                    className="w-full h-80 object-cover rounded-lg"
                                />
                            </div>

                            {/* Introduction */}
                            <p className="text-gray-700 text-base leading-relaxed mb-6">
                                Cataract is the clouding of the natural crystalline lens and typically occurs because of ageing, although other reasons may be childhood eye infections, exposure to ultra violet and associated health problems like diabetes and eye injuries.
                            </p>

                            <p className="text-gray-700 text-base leading-relaxed mb-8">
                                Surgery is the only known effective treatment for cataract removal. All cataract surgeries are aimed at removal of the cloudy natural lens and replacing it with an Intra Ocular Lens (IOL). At Oracle Eye care phacoemulsification is performed (No Injection & No Stitch Surgery) and a foldable IOL is inserted. These are suitable for the surgery which are explained below. These lenses can be inserted through a small 1.8 to 2.8 mm opening.
                            </p>

                            <p className="text-gray-700 text-base leading-relaxed mb-8">
                                Centurion vision system utilizes the advanced technology for cataract surgery available throughout the world. It has significantly automated the complicated steps of cataract surgery.
                            </p>

                            <p className="text-gray-700 text-base leading-relaxed mb-12">
                                Best cataract treatment requires the combination of expertise of experienced doctors and latest technology working together. Oracle Eye care is considered as one of the leading hospitals in western UP for cataract surgery. The hospitals are fully equipped with trained eye specialists for treatment of the patients.
                            </p>

                            {/* Surgical Advantage Section */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-6">Surgical Advantage</h2>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Less traumatic</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Enables Astigmatism correction at the time of cataract surgery</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Greater safety, precision & accuracy</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Better visual outcome with quicker recovery</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Micro Incision Cataract Surgery */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Micro Incision Cataract Surgery</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-4">
                                    Over the years the size of corneal incision made during cataract surgery has considerably reduced leading to improved visual outcome and quicker post procedure recovery for the patient.
                                </p>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Requires a very small incision of about 2.2 mm</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Cataract is emulsified into small pieces by phacoemulsification and a foldable IOL is implanted</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Walk-in, Walk out procedure</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Stitch less, injection, painless surgery</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Self healing and seal post-operative recovery</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Phacoemulsification */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Phacoemulsification</h2>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Requires a small incision of 3.2 mm</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Stitch less surgery</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Cataract is emulsified and removed using an ultrasonic phacoemulsification probe</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">Foldable IOL is implanted</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Oracle Advantage */}
                            <div className="mb-10">
                                <h2 className="text-2xl font-medium text-gray-900 mb-4">Oracle Advantage</h2>
                                <p className="text-gray-700 text-base leading-relaxed mb-4">
                                    Centre for Sight has always been adopting the latest technology in eye care that has resulted in improved visual outcome and comfort for the patient. From Ocujet technology Stellaris in its different versions we have introduced the latest generation phaco machines.
                                </p>
                                <p className="text-gray-700 text-base leading-relaxed mb-4">
                                    Oracle houses the most advanced phacoemulsification systems-the Centurion vision system from Alcon offers a wide range of premium biological lens options to its patients.
                                </p>
                                <p className="text-gray-700 text-base leading-relaxed mb-6">
                                    With Centurion vision system the cataract surgery can now be more Safe & accurate. Automating the most crucial steps in cataract surgery allows minimum pain & maximum accuracy and also ensures a quick surgery & quicker recovery. At Oracle Eye care we offer latest and most advanced Cataract surgery treatment and are confident to deliver premium intraocular lens.
                                </p>
                            </div>

                            {/* IOL Types */}
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-2xl font-medium text-gray-900 mb-4">Aberration free/ Aspheric IOL5</h2>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        These IOLs give good quality of vision post-operative due to the lens design. It also improves the contrast sensitivity of the patient and good night vision. These lenses also filter the harmful UV light and blue light which are said to be harmful to the retina.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-medium text-gray-900 mb-4">Toric IOL5</h2>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        These IOLs correct the preexisting corneal astigmatism there by reducing the possibility of spectacle wear for distant vision post operatively.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-medium text-gray-900 mb-4">Multifocal IOLs</h2>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        These IOLs give good vision for all distances hence almost 90% of the day to day activities can be performed without the need for additional glasses. Rarely the patient may experience glare during nights post operatively but usually gets adapted within a few months.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-medium text-gray-900 mb-4">Accommodating IOLs</h2>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        These IOLs have flexible hinges that enables them to change focus for different distances hence providing clear distance, intermediate and near vision without glasses.
                                    </p>
                                </div>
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

export default Cataractservice;
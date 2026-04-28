import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Clock } from 'lucide-react';

import { useNavigate } from 'react-router-dom';



const officeHours = [
  { day: "Monday", time: "09:00AM - 7:00PM" },
  { day: "Tuesday", time: "09:00AM - 7:00PM" },
  { day: "Wednesday", time: "09:00AM - 7:00PM" },
  { day: "Thursday", time: "09:00AM - 7:00PM" },
  { day: "Friday", time: "09:00AM - 7:00PM" },
  { day: "Saturday", time: "09:00AM - 7:00PM" },
  
];

const CharitableWingContent = () => {


  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/Appointment');
    window.scrollTo(
      {
        top:0,
        behavior:'smooth'
      }
    )
  }

  return (

    <>
      <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-15'>
        <div className='uppercase flex justify-center items-center flex-col text-white'>
          <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold  mb-8'> charitable wing</h1>
          <div className='flex justify-center items-center gap-3 font-medium'>
            <p> home</p>
            <span>/</span>
            <p>charitable wing</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 rounded-lg shadow-2xl px-6 py-4">
            {/* Page Title */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-medium text-gray-800 mb-2 px-2 pt-2">
                CHARITABLE <span className="text-pink-600">WING</span>
              </h1>
            </div>

            {/* Hero Image */}
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Charitable Wing - Hands holding heart"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>

            {/* Introduction */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Prithvi Healthcare Charitable Society-PHCCS</h2>
              <p className="text-gray-600 mb-4">
                Prithvi healthcare Charitable Society is a unique project of Dr Dripesh Kak which came into existence on January 1, 2016. PHCCS covers
                the spectrum of eye related diseases and disorders within Moradabad.
              </p>
              <p className="text-gray-600 mb-4">It screens patients for:</p>
              <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
                <li>Cataract-Free eye camps and around Moradabad</li>
                <li>Screen patients for refractive errors</li>
                <li>Performing free Cataract & IOL surgeries</li>
                <li>Performing free-net transplant surgeries</li>
                <li>Distributing free spectacles and medicines to the needy</li>
                <li>Advance dental facilities for refractive error and eye-related</li>
              </ul>
            </div>

            {/* Mission */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">PRIYA EV ACADEMY BANSI SARITA MAI PREM SEVAYAN FOUNDATION</h3>
              <p className="text-gray-600 mb-4">
                PHCCS 3-On club-Eyg care looks forward to subsidize the problems from this society. Our vision is healthy India.
              </p>
              <p className="text-gray-600 mb-4">
                PHCCS Mission - Our mission is to cover 10000 villages in Moradabad and suburbs to provide quality service to the underprivileged and
                help them retain and regain their vision.
              </p>
            </div>

            {/* Objectives */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Objectives</h3>
              <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
                <li>Eradicate blindness and eye problems</li>
                <li>Give fitting quality life and care after fixing standard to every possible way</li>
                <li>Educate people about the importance of healthy & hygienic life</li>
              </ul>
            </div>

            {/* Team */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Team</h3>
              <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
                <li>Doctors (M.S)</li>
                <li>Coordinators</li>
                <li>Co-coordinators</li>
                <li>Most office co-ordinators & Others</li>
              </ul>
            </div>

            {/* Service Description */}
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                As a service oriented institution started with noble objective of reaching out quality eye care to the poor and needy, Oracle Eye Care
                Hospital caters 80% of its patients free of cost. Under these screening programs, patients found needing treatment are transported to the
                best hospital, given cost along with medications and surgery overall at a free of cost at all central cost.
              </p>
            </div>

            {/* Major Expenses */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Major Expenses</h3>
              <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
                <li>Advertisement salary</li>
                <li>Equipment and salary</li>
                <li>Cost of transportation and salaries medicines to the patients that is near these machines buyback-in</li>
                <li>Running expenses like diesel, food, and vehicle maintenance costs</li>
                <li>Maintenance of the (NCCS) in Rs. 2500</li>
              </ul>
            </div>

            {/* Blind Free India Project */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Blind Free India - A Reality Project</h3>
              <p className="text-gray-600 mb-4">
                Oracle Eye Care hospital working with aim of "Blind free India" this campaign is a unique and ambitious project through which was achieve and
                extended support will help serve underpaid patients to be operated free of cost on the dates specified by you every year.
              </p>
            </div>

            {/* Donation Info */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Donation Info</h3>
              <p className="text-gray-600 mb-4">
                Donate and make a visual difference in the lives of poor people. Your donations towards this scheme are. You may ask in your Request
                demand with in favor of health healthcare Charitable Society PHCCS.
              </p>
            </div>

            {/* Donation Options */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Donation Option</h3>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cataract Surgery SICS Cost:</span>
                    <span className="font-semibold">Rs. 2,500.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phaco Intra lens surgery of 1 poor patient:</span>
                    <span className="font-semibold">Rs. 5,000.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Corneal Transplant for 1 poor patient:</span>
                    <span className="font-semibold">Rs. 25,000.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Glaucoma Treatment for 1 poor patient:</span>
                    <span className="font-semibold">Rs. 5,000.00</span>
                  </div>
                  <div className="flex justify-between md:col-span-2">
                    <span className="text-gray-600">Refractive Screening Camp for 100-200 poor persons in a rural village or an urban slum:  </span>
                    <span className="font-semibold">Rs. 10,000.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Bank Details for Donation</h3>
              <div className="bg-white border border-gray-200 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600 font-medium">Bank Name:</span>
                    <p className="text-gray-800">State Bank of India (SBI)</p>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">Branch Code:</span>
                    <p className="text-gray-800">000102</p>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">Account Name:</span>
                    <p className="text-gray-800">Prithvi healthcare charitable society (PHCCS)</p>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">Account No:</span>
                    <p className="text-gray-800">36519682783</p>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">SB IFSC Code:</span>
                    <p className="text-gray-800">SBIN0000692</p>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">MICR Code:</span>
                    <p className="text-gray-800">244002013</p>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-gray-600 font-medium">Address:</span>
                    <p className="text-gray-800">State bank of india main branch Moradabad Uttar Pradesh India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Office Hours */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 sticky top-8">
              <div className="flex items-center mb-6">
                <Clock className="w-6 h-6 text-purple-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">Office Hours</h3>
              </div>

              <div className="space-y-3">
                {officeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="font-medium text-gray-700">{schedule.day}:</span>
                    <span className="text-purple-600 font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="space-y-4">
                  <div className="flex items-start">
  <MapPin className="w-5 h-5 text-purple-600 mr-3 mt-0.5" />

  <div className="flex flex-col gap-3">
    
    {/* Address 1 */}
    <div>
      <p className="font-semibold text-gray-800">Address</p>
      <p className="text-sm text-gray-600">
        181 Ram Ganga Vihar, Phase 1 MDA,<br />
        Near Yuvraj Residency, Moradabad<br />
        (UP) 244105,
      </p>
    </div>

    {/* Address 2 */}
    <div>
    
      <p className="text-sm text-gray-600">
        High Street, TDI City, Parampara, MDA,<br />
        Moradabad, Uttar Pradesh.
      </p>
    </div>

  </div>
</div>

                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-purple-600 mr-3" />
                    <div>
                      <p className="font-semibold text-gray-800">Phone</p>
                      <p className="text-sm text-gray-600">+91 7500503111</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-purple-600 mr-3" />
                    <div>
                      <p className="font-semibold text-gray-800">Email</p>
                      <p className="text-sm text-gray-600">oracleeyecare@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6">
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer" onClick={handleNavigate}>
                  Get Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CharitableWingContent;
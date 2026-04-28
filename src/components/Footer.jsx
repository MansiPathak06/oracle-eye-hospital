import React from "react";
import { MapPin, Phone, Mail, ArrowRight, Facebook, Instagram, Linkedin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/appointment");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top Grid */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">MediCare</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing world-class treatments in cataract, LASIK, retina,
              glaucoma, pediatric ophthalmology, and more.
            </p>

           <div className="flex space-x-3">
  <a
    href="https://www.facebook.com/oracleeyehospital/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center border border-gray-600 text-gray-300 hover:text-white hover:border-rose-800 transition"
  >
    <Facebook size={16} />
  </a>

  {/* <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center border border-gray-600 text-gray-300 hover:text-white hover:border-rose-800 transition"
  >
    <Linkedin size={16} />
  </a> */}

  <a
    href="https://www.instagram.com/oracleeyehospital/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center border border-gray-600 text-gray-300 hover:text-white hover:border-rose-800 transition"
  >
    <Instagram size={16} />
  </a>
</div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/Cataractservice" className="text-gray-400 text-sm hover:text-rose-800 transition">Cataract service</Link></li>
              <li><Link to="/computervisionsyndrome" className="text-gray-400 text-sm hover:text-rose-800 transition">Computer vision syndrome</Link></li>
              <li><Link to="/cornearefractive" className="text-gray-400 text-sm hover:text-rose-800 transition">Cornea refractive</Link></li>
              <li><Link to="/glaucomaservice" className="text-gray-400 text-sm hover:text-rose-800 transition">Glaucoma service</Link></li>
              <li><Link to="/pediatriceyeservice" className="text-gray-400 text-sm hover:text-rose-800 transition">Pediatric eye service</Link></li>
              <li><Link to="/vitreoretinacinic" className="text-gray-400 text-sm hover:text-rose-800 transition">Vitreoretina clinic</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/home" className="text-gray-400 text-sm hover:text-rose-800 transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 text-sm hover:text-rose-800 transition">About</Link></li>
              <li><Link to="/specialist" className="text-gray-400 text-sm hover:text-rose-800 transition">Doctors</Link></li>
              <li><Link to="/blogs" className="text-gray-400 text-sm hover:text-rose-800 transition">Blogs</Link></li>
              <li><Link to="/appointment" className="text-gray-400 text-sm hover:text-rose-800 transition">Appointment</Link></li>
              <li><Link to="/contact" className="text-gray-400 text-sm hover:text-rose-800 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Working Hours</h3>

            <div className="border border-gray-700 p-4 space-y-3">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Mon - Sat</span>
                <span className="text-white">9:00AM - 7:00PM</span>
              </div>
              
              {/* <div className="flex justify-between text-sm text-gray-400">
                <span>Sunday</span>
                <span className="text-white">10:00AM - 4:00PM</span>
              </div> */}

              <button
                onClick={handleNavigate}
                className="w-full mt-3 bg-rose-800 hover:bg-rose-900 text-white text-sm py-2 flex items-center justify-center gap-2 transition"
              >
                Book Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-10 pt-6 border-t border-gray-700 grid md:grid-cols-3 gap-6">

         <div className="flex items-start gap-3">
  <div className="w-8 h-8 flex items-center justify-center bg-rose-800">
    <MapPin className="w-4 h-4 text-white" />
  </div>

  {/* Wrap both addresses in a column */}
  <div className="flex flex-col">
    <p className="text-gray-400 text-sm">
      181 Ram Ganga Vihar, Phase 1 MDA, Moradabad (UP),
    </p>
    <p className="text-gray-400 text-sm">
      High Street, TDI City, Parampara, MDA, Moradabad (UP).
    </p>
  </div>
</div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 flex items-center justify-center bg-rose-800">
              <Phone className="w-4 h-4 text-white" />
            </div>
            <div className="text-gray-400 text-sm">
              <p>+91 8006803111</p>
              <p>+91 7500503111</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 flex items-center justify-center bg-rose-800">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <p className="text-gray-400 text-sm">
              oracleeyecare@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
          2026 © Oracle Eye Hospital. Designed & Developed by{" "}
          <span className="text-white hover:text-rose-800 cursor-pointer transition">
            Zentrix Infotech
          </span>
        </div>
      </div>
    </footer>
  );
}
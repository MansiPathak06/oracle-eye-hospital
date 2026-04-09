import React from "react";
import {
  MessageSquare,
  FileText,
  Calendar,
  Star,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

import myImage from "../assets/oracle-eye-hospital-logo.png";
import Logo from "../assets/nabh-logo-updated.png";
import { useNavigate } from "react-router-dom";

const OracleHeader = () => {
  const navigate = useNavigate();

  const handleNavigate = () => navigate("/appointment");
  const handleBlogs = () => navigate("/blogs");
  const handleFeedback = () => navigate("/feedback");

  return (
    <div className="w-full hidden lg:block">

      {/* 🔴 TOP BAR (white + rose text) */}
      <div className="bg-white border-b border-gray-200 px-3 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Ratings */}
          <div className="flex gap-4">
            <div className="flex items-center gap-1 text-rose-800">
              <span className="text-sm font-medium">4.2</span>
              <div className="flex gap-[2px]">
                {[1, 2, 3, 4].map((s) => (
                  <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />
                ))}
                <Star size={12} className="fill-gray-300 text-gray-300" />
              </div>
            </div>

            <div className="flex items-center gap-1 text-rose-800">
              <Facebook size={12} />
              <span className="text-sm font-medium">5.0</span>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">

            <button
              onClick={handleFeedback}
              className="border border-rose-800 text-rose-800 px-2 py-1 text-[12px] font-medium flex items-center gap-1 hover:bg-rose-800 hover:text-white transition"
            >
              <MessageSquare size={12} />
              FEEDBACK
            </button>

            <button
              onClick={handleBlogs}
              className="border border-rose-800 text-rose-800 px-2 py-1 text-[12px] font-medium flex items-center gap-1 hover:bg-rose-800 hover:text-white transition"
            >
              <FileText size={12} />
              BLOG
            </button>

            {/* Social */}
            <div className="flex gap-1 ml-2">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-6 h-6 flex items-center justify-center border border-gray-300 text-gray-600 hover:text-rose-800 hover:border-rose-800 transition"
                  >
                    <Icon size={12} />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 🔵 MIDDLE SECTION (clean white) */}
      <div className="bg-white px-3 py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <img
            src={myImage}
            alt="Oracle Eye Hospital"
            className="h-10 object-contain"
          />

          {/* NABH */}
          <img
            src={Logo}
            alt="NABH"
            className="h-12 object-contain"
          />

          {/* Button */}
          <button
            onClick={handleNavigate}
            className="border border-rose-800 text-rose-800 px-4 py-1.5 text-sm font-medium flex items-center gap-2 hover:bg-rose-800 hover:text-white transition"
          >
            <Calendar size={16} />
            Get Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default OracleHeader;
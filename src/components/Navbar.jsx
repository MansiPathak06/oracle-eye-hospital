import React, { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Users,
  Building,
  Stethoscope,
  Image,
  Newspaper,
  GraduationCap,
  Heart,
  UserCheck,
  MessageSquare,
  Phone,
  Eye,
} from "lucide-react";

import myImage from "../assets/oracle-eye-hospital-logo.png";
import Logo from "../assets/nabh-logo-updated.png";
import { Link } from "react-router-dom";

const ModernNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const navItems = [
    {
      name: "Home",
      icon: <Home size={16} />,
      href: "/",
    },
    {
      name: "About Us",
      icon: <Users size={16} />,
      href: "/about",
      hasDropdown: true,
      dropdownItems: [
        { name: "Chairman Message", href: "/chairmanmessage" },
        { name: "Board of Directors", href: "/boardofDirectors" },
      ],
    },
    {
      name: "Facilities",
      icon: <Building size={16} />,
      href: "/facilities",
      hasDropdown: true,
      dropdownItems: [
        { name: "Cataract Service", href: "/cataractservice" },
        { name: "Computer Vision Syndrome", href: "/computervisionsyndrome" },
        { name: "Cornea refractive", href: "/cornearefractive" },
        { name: "Vitreoretina clinic", href: "/vitreoretinacinic" },
        { name: "Pediatric eye service", href: "/pediatriceyeservice" },
        { name: "Glaucoma service", href: "/glaucomaservice" },
      ],
    },
    {
      name: "Doctors",
      icon: <Stethoscope size={16} />,
      href: "/specialist",
    },
    {
      name: "Gallery",
      icon: <Image size={16} />,
      href: "/gallery",
    },
    {
      name: "News",
      icon: <Newspaper size={16} />,
      href: "/news",
    },
    {
      name: "Academic",
      icon: <GraduationCap size={16} />,
      href: "/academic",
    },
    {
      name: "Charitable Wing",
      icon: <Heart size={16} />,
      href: "/charitable",
    },
    {
      name: "Empanelment",
      icon: <UserCheck size={16} />,
      href: "/empanelment",
    },
    {
      name: "Testimonials",
      icon: <MessageSquare size={16} />,
      href: "/testimonials",
    },
    {
      name: "Contact Us",
      icon: <Phone size={16} />,
      href: "/contact",
    },
  ];

  return (
    <div className="w-full">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">

          {/* 🔥 Reduced height */}
          <div className="flex justify-between items-center h-14">

            {/* LOGO (compact) */}
            <div className="flex items-center space-x-2 lg:hidden">
              <img src={myImage} className="h-8 w-20 object-contain" />
              <img src={Logo} className="h-8 w-12 object-contain" />
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center justify-center flex-1">

              {/* 🔥 Reduced spacing */}
              <div className="flex items-center gap-2 xl:gap-3">

                {navItems.slice(0, 10).map((item, index) => (
                  <div key={index} className="relative group">

                    <Link
                      to={item.href}
                      className="flex items-center text-gray-700 hover:text-rose-800 font-medium py-1 px-2 text-[13px] leading-none"
                      onClick={
                        item.hasDropdown ? (e) => e.preventDefault() : undefined
                      }
                    >
                      <span className="whitespace-nowrap">{item.name}</span>
                      {item.hasDropdown && (
                        <ChevronDown size={12} className="ml-1" />
                      )}
                    </Link>

                    {/* DROPDOWN (compact) */}
                    {item.hasDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 shadow-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        {item.dropdownItems?.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={subItem.href}
                            className="block px-3 py-2 text-[13px] text-gray-700 hover:text-rose-800 hover:bg-gray-50"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* BUTTON (compact) */}
                <Link
                  to="/contact"
                  className="ml-2 bg-rose-800 text-white px-4 py-1.5 text-[13px] font-medium hover:bg-rose-900 transition"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* MOBILE BUTTON */}
            <button
              onClick={toggleMenu}
              className="lg:hidden w-9 h-9 border border-gray-300 flex items-center justify-center"
            >
              {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </nav>

      {/* OVERLAY */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={toggleMenu}
        />
      )}

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 left-0 h-full w-full max-w-xs bg-white z-50 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-rose-800 text-white">
          <div className="flex items-center space-x-2">
            <Eye size={16} />
            <span className="text-sm font-medium">
              Oracle Eye Hospital
            </span>
          </div>

          <button onClick={toggleMenu}>
            <X size={16} />
          </button>
        </div>

        {/* MENU */}
        <div className="p-2 overflow-y-auto">

          {navItems.map((item, index) => (
            <div key={index}>

              <div className="flex items-center justify-between">

                <Link
                  to={item.href}
                  onClick={
                    !item.hasDropdown
                      ? toggleMenu
                      : (e) => e.preventDefault()
                  }
                  className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-rose-800 hover:bg-gray-50 flex-1 text-sm"
                >
                  {item.icon}
                  {item.name}
                </Link>

                {item.hasDropdown && (
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="px-2"
                  >
                    <ChevronDown
                      size={14}
                      className={`transition ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* DROPDOWN */}
              {item.hasDropdown && (
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    activeDropdown === item.name
                      ? "max-h-80"
                      : "max-h-0"
                  }`}
                >
                  {item.dropdownItems?.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      to={subItem.href}
                      onClick={toggleMenu}
                      className="block px-8 py-2 text-[13px] text-gray-600 hover:text-rose-800 hover:bg-gray-50"
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModernNavbar;
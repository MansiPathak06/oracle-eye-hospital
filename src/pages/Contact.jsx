import { useState } from "react";
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white">

      {/* 🔴 HEADER */}
      <div className="bg-white border-b border-gray-200 py-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
          Contact <span className="text-rose-800">Us</span>
        </h1>
        <div className="text-sm text-gray-500">
          Home / <span className="text-rose-800">Contact</span>
        </div>
      </div>

      {/* 🔵 MAIN */}
      <div className="max-w-7xl mx-auto px-4 py-10">

        <div className="grid lg:grid-cols-2 border border-gray-200">

          {/* LEFT */}
          <div className="p-6 space-y-6">

            <h2 className="text-lg font-semibold text-gray-900 uppercase">
              Get in Touch
            </h2>

            <p className="text-sm text-gray-600">
              Schedule visits and get personalized consultation without inconvenience.
            </p>

            {/* ADDRESS */}
<div className="flex gap-3">
  <div className="w-8 h-8 flex items-center justify-center bg-rose-800 text-white">
    <MapPin size={16} />
  </div>

  {/* Multiple addresses */}
  <div className="flex flex-col gap-3 text-sm text-gray-700">
    
    {/* Address 1 */}
    <div>
      <p className="font-medium">Oracle Eye Hospital</p>
      <p>
        181 Ram Ganga Vihar Phase 1 MDA,<br />
        Moradabad, Uttar Pradesh 244105
      </p>
    </div>

    {/* Address 2 */}
    <div>
      <p className="font-medium">Oracle Eye Hospital</p>
      <p>
        High Street, TDI City, Parampara, MDA,<br />
        Moradabad, Uttar Pradesh
      </p>
    </div>

  </div>
</div>

            {/* EMAIL */}
            <div className="flex gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-rose-800 text-white">
                <Mail size={16} />
              </div>
              <div className="text-sm text-gray-700">
                oracleeyecare@gmail.com
              </div>
            </div>

            {/* PHONE */}
            <div className="flex gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-rose-800 text-white">
                <Phone size={16} />
              </div>
              <div className="text-sm text-gray-700">
                <p>+91 8006803111</p>
                <p>+91 7500503111</p>
              </div>
            </div>

            {/* SOCIAL */}
          <div>
  <p className="text-xs font-medium text-gray-900 mb-2">
    Follow us
  </p>

  <div className="flex gap-2">
    {[
      {
        icon: Facebook,
        link: "https://www.facebook.com/oracleeyehospital/",
      },
      
      {
        icon: Instagram,
        link: "https://www.instagram.com/oracleeyehospital/", // replace later
      },
      {
        icon: Youtube,
        link: "https://www.youtube.com/channel/UCzrx964MMTzlFkUdm3rlcwg", // replace later
      },
    ].map((item, i) => {
      const Icon = item.icon;
      return (
        <a
          key={i}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-7 h-7 flex items-center justify-center border border-gray-300 text-gray-600 hover:text-rose-800 hover:border-rose-800 transition"
        >
          <Icon size={14} />
        </a>
      );
    })}
  </div>
</div>
          </div>

          {/* RIGHT FORM */}
          <div className="p-6 border-l border-gray-200">

            <h2 className="text-lg font-semibold text-gray-900 uppercase mb-4">
              Send Message
            </h2>

            <form
              action="https://formsubmit.co/oracleeyehospital@gmail.com"
              method="POST"
              className="space-y-4"
            >
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                  required
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Insurance"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                  required
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                required
              />

              <textarea
                name="message"
                rows={4}
                placeholder="Message"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:border-rose-800 outline-none"
                required
              />

              <button
                type="submit"
                className="w-full bg-rose-800 text-white py-2 text-sm font-medium hover:bg-rose-900 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* MAP */}
<div className="mx-4 mb-10 border border-gray-200 h-80">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d13980.087451357822!2d78.71381520000001!3d28.838209100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1soracle%20eye%20hospital%20map!5e0!3m2!1sen!2sin!4v1777368966311!5m2!1sen!2sin"
    className="w-full h-full border-0"
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
    </div>
  );
}
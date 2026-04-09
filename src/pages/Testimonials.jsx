import React from "react";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rohit Sharma",
      rating: 5,
      text: "I underwent cataract surgery at Oracle Eye Hospital and the experience was excellent. The doctors were very professional and the staff was extremely supportive throughout the process.",
    },
    {
      id: 2,
      name: "Neha Verma",
      rating: 5,
      text: "The consultation process was smooth and well-organized. The doctors explained everything clearly and made me feel comfortable before my LASIK procedure.",
    },
    {
      id: 3,
      name: "Amit Gupta",
      rating: 4,
      text: "Highly recommended hospital for eye care. The facilities are modern and the team is very experienced. My vision has improved significantly after treatment.",
    },
    {
      id: 4,
      name: "Pooja Singh",
      rating: 5,
      text: "Very clean and well-maintained hospital. The staff is polite and attentive. I had a great experience during my visit and follow-ups.",
    },
  ];

  return (
    <div className="bg-white">

      {/* HEADER */}
      <div className="bg-white border-b border-gray-200 py-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3 uppercase">
          Testimonials
        </h1>
        <div className="text-sm text-gray-500">
          Home / <span className="text-rose-800">Testimonials</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-4 py-10">

        <div className="grid sm:grid-cols-2 gap-6">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 p-5 hover:border-rose-800 transition"
            >

              {/* STARS */}
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < item.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* TEXT */}
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                “{item.text}”
              </p>

              {/* NAME */}
              <div className="border-t border-gray-200 pt-3">
                <p className="text-sm font-semibold text-gray-900">
                  {item.name}
                </p>
                <p className="text-xs text-rose-800">Patient</p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Testimonials;
import React from "react";
import Banner from "../components/Banner";
import doctor1 from "../assets/girgesh.jpeg";
import doctor2 from "../assets/middle_doctor.jpg";
import doctor3 from "../assets/dr.jayant_guha.jpg";
import doctor4 from "../assets/dr.priya.jpg";

function BoardofDirectors() {
  const directors = [
    {
      id: 1,
      name: "Dr. Grijesh Kain",
      position: "Chairman & Managing Director",
      qualification: "MBBS, MD",
      experience: "15+ years",
      specialization: "Cataract & Refractive Surgeon",
      image: doctor1,
    },
    {
      id: 2,
      name: "Dr. Ramesh Kumar",
      position: "Glaucoma Specialist",
      qualification: "MBBS, MS (Ophthalmology)",
      experience: "15+ years",
      specialization: "Glaucoma surgery",
      image: doctor2,
    },
    {
      id: 3,
      name: "Mr. Rajesh Kumar",
      position: "Director of Finance",
      qualification: "CA, CFA",
      experience: "18+ years",
      specialization: "Vitreoretinal Surgeon",
      image: doctor3,
    },
    {
      id: 4,
      name: "Dr. Megha Srivastava",
      position: "Director of Operations",
      qualification: "MBBS, MBA",
      experience: "12+ years",
      specialization: "Dental Specialist",
      image: doctor4,
    },
  ];

  return (
    <div>

      {/* 🔴 HEADER (clean white) */}
      <div className="bg-white border-b border-gray-200 py-12 flex justify-center items-center">
        <div className="text-center uppercase">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            Board of <span className="text-rose-800">Directors</span>
          </h1>
          <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
            <p>Home</p>
            <span>/</span>
            <p className="text-rose-800">Board of Directors</p>
          </div>
        </div>
      </div>

      {/* 🔵 CONTENT */}
      <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <div className="mb-10 border-b border-gray-200 pb-4">
            <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900">
              Board of <span className="text-rose-800">Directors</span>
            </h2>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {directors.map((director) => (
              <div
  key={director.id}
  className="border border-gray-200 bg-white hover:border-rose-800 transition duration-200"
>
  {/* IMAGE */}
  <div className="h-56 overflow-hidden">
    <img
      src={director.image}
      alt={director.name}
      className="w-full h-full object-contain"
    />
  </div>

  {/* CONTENT */}
  <div className="p-3">

    {/* NAME + POSITION */}
    <div className="mb-2">
      <h3 className="text-sm font-semibold text-gray-900 leading-tight">
        {director.name}
      </h3>
      <p className="text-xs text-rose-800 font-medium">
        {director.position}
      </p>
    </div>

    {/* DETAILS (compact grid style) */}
    <div className="text-xs text-gray-700 space-y-1">

      <div className="flex justify-between">
        <span className="text-gray-500">Qual:</span>
        <span className="text-gray-900">{director.qualification}</span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">Exp:</span>
        <span className="text-gray-900">{director.experience}</span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">Spec:</span>
        <span className="text-gray-900 text-right max-w-[60%]">
          {director.specialization}
        </span>
      </div>

    </div>
  </div>
</div>
            ))}
          </div>
        </div>
      </div>

      <Banner />
    </div>
  );
}

export default BoardofDirectors;
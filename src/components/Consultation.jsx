import React from "react";

const Consultation = () => {
  const steps = [
    {
      number: 1,
      title: "Get A Free Consultation!",
      description:
        "Once upon a time there was a thirsty crow he flew here and there in search of water.",
    },
    {
      number: 2,
      title: "Pre Procedure Steps!",
      description:
        "But he could not find water anywhere at last he reached in a garden where.",
    },
    {
      number: 3,
      title: "Best Doctors! For Eyes!",
      description:
        "Thirsty Crow should Call us at: 123-123-1234 to drink water asap before.",
    },
    {
      number: 4,
      title: "Dry Eyes Consultation",
      description:
        "We are providing free consultation for dry eyes if you are having problem get info.",
    },
    {
      number: 5,
      title: "Treatment Complete!",
      description:
        "Final step in your journey to better eye health with our expert care.",
    },
  ];

  return (
    <div className="bg-white py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 tracking-wide uppercase">
            Consultation, Pre{" "}
            <span className="text-rose-800">Procedure</span>,{" "}
            <span className="text-rose-800">Treatment</span>
          </h1>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gray-300"></div>
          <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gray-300"></div>

          {/* Items */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex items-center justify-center lg:justify-start">

                {/* Dot */}
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-rose-800 border-2 border-white z-10"></div>

                {/* Mobile Number */}
                <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 -top-10 w-9 h-9 bg-rose-800 text-white text-sm flex items-center justify-center z-10">
                  {step.number}
                </div>

                {/* Card */}
                <div
                  className={`w-full max-w-sm border border-gray-200 bg-white p-5 shadow-sm mx-6
                  ${index % 2 === 0
                      ? "lg:mr-auto lg:translate-x-[8%] xl:translate-x-[18%]"
                      : "lg:ml-auto lg:translate-x-[-8%] xl:translate-x-[-18%]"
                    }`}
                >
                  {/* Title + Number */}
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-rose-800 text-white flex items-center justify-center text-sm font-semibold mr-3">
                      {step.number}
                    </div>
                    <h3 className="text-sm md:text-base font-semibold text-gray-900">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting Line */}
                <div
                  className={`hidden lg:block absolute top-1/2 w-10 h-px bg-gray-300
                  ${index % 2 === 0
                      ? "right-1/2 mr-2"
                      : "left-1/2 ml-2"
                    }`}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Consultation;
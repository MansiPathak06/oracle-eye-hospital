import Chairman from "../../public/images/chairman_message.jpg";

const Chairmanmessage = () => {
  return (
    <div>

      {/* 🔴 HEADER (clean white instead of dark gradient) */}
      <div className="bg-white border-b border-gray-200 py-12 flex justify-center items-center">
        <div className="uppercase text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            Chairman <span className="text-rose-800">Message</span>
          </h1>
          <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
            <p>Home</p>
            <span>/</span>
            <p className="text-rose-800">Chairman Message</p>
          </div>
        </div>
      </div>

      {/* 🔵 CONTENT */}
      <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* IMAGE */}
            <div className="flex justify-center lg:justify-start">
              <div className="w-72 lg:w-[420px] h-[400px] lg:h-[520px] border border-gray-200 overflow-hidden">
                <img
                  src={Chairman}
                  alt="Chairman"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="space-y-5">

              {/* TITLE */}
              <div className="border-b border-gray-200 pb-3">
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900">
                  Chairman's <span className="text-rose-800">Message</span>
                </h2>
              </div>

              {/* TEXT */}
              <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base">

                <p>
                  As you are aware, technologies change from time to time and even very advanced equipments become obsolete. The urge to be the best helps us evolve with the ever changing environment, keep abreast with improved techniques and equip ourselves with relevant state of the art technology.
                </p>

                <p>
                  India is rapidly becoming a destination for international medical tourism due to high quality professional care executed at reasonable and affordable rates.
                </p>

                <p>
                  We believe in high quality patient care. Currently, we have highly skilled professionals to take care of our large patient base. We take pride in letting you know that we match our growing volume of work with improving quality.
                </p>

                <p>
                  We are now ready to shift gears to venture into research, specifically clinical and applied. Our efforts are directed towards groundwork towards this goal.
                </p>

                <p>
                  We believe that by collaborating nationally and internationally with institutions that have advanced research capabilities, we can avoid reinventing the wheel. Interdisciplinary approach is not only the fashion, but a necessity today.
                </p>

                <p>
                  Our long term vision is to be recognized among the best research and academic institutions in the world.
                </p>

                <p>
                  I am positive that this is a realistic goal, considering our core team of young, energetic and highly skilled professionals.
                </p>

                <p>
                  We hope you will enjoy this brief journey through our family.
                </p>

              </div>

              {/* SIGNATURE */}
              <div className="pt-5 border-t border-gray-200">
                <p className="text-sm font-semibold text-gray-900">Sincerely,</p>
                <p className="text-sm text-gray-700">
                  Dr. Grijesh Kain (Chairman & Managing Director)
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Chairmanmessage;
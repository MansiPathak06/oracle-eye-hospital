import { useNavigate } from "react-router-dom";

export default function HealthPlanBanner() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/appointment");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-4xl mx-auto my-8 px-4">
      
      <div className="bg-rose-800 text-white p-8 md:p-10 border border-rose-900 relative">
        
        {/* Content */}
        <div className="text-center">
          
          <p className="text-sm md:text-base font-medium text-rose-100 mb-4">
            If you have any questions, we are here to help.
          </p>

          <h3 className="text-xl md:text-2xl font-semibold mb-6 tracking-wide">
            DON'T HESITATE TO CONTACT US ANY TIME.
          </h3>

          <button
            onClick={handleNavigate}
            className="bg-white text-rose-800 px-6 py-2 text-sm md:text-base font-semibold border border-white hover:bg-gray-100 transition-colors duration-200"
          >
            BOOK YOUR VISIT WITH US
          </button>
        </div>

      </div>
    </section>
  );
}
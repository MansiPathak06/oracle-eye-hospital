import React from "react";
import { useNavigate } from "react-router-dom";

export default function LatestArticles() {
  const articles = [
    {
      id: 1,
      image:
        "https://i.pinimg.com/1200x/e2/96/0f/e2960f8fb16fe4e1ccbda0294e71182d.jpg",
      title:
        "4 Vision therapy exercises you can do at home to improve your eyesight.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
      title: "How to pick the right sunglasses for you?",
    },
    {
      id: 3,
      image:
        "https://i.pinimg.com/1200x/55/3e/d9/553ed98d61e0a922641e44cee59f6918.jpg",
      title: "Computer Vision Syndrome: Symptoms & Remedies",
    },
  ];

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/Articles");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className="mb-10 border-b border-gray-200 pb-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 uppercase tracking-wide">
            Latest{" "}
            <span className="text-rose-800">Articles</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="border border-gray-200 bg-white hover:border-rose-800 transition-all duration-200 cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm md:text-base font-medium text-gray-800 leading-snug hover:text-rose-900 transition-colors duration-200">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10">
          <button
            onClick={handleNavigate}
            className="px-6 py-2 text-sm font-medium text-white bg-rose-800 hover:bg-rose-900 transition-colors duration-200"
          >
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}
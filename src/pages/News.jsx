import Banner from "../components/Banner";

import news1 from "../assets/news_1.jpg";
import news2 from "../assets/news_2.jpg";
import news3 from "../assets/news_3.jpg";
import girjesh from "../assets/girgesh.jpeg";
import image1 from "../assets/image_1.jpg";

const NewsEventsSection = () => {

  const trendingnewsItems = [
    {
      id: 1,
      category: "Achievement",
      date: "October 10, 2025",
      title:
        "Oracle Eye Hospital Achieves NABH Certification for Quality Excellence",
      description:
        "Oracle Eye Hospital becomes NABH certified, marking a milestone in quality eye care services.",
      image: image1,
    },
    {
      id: 2,
      category: "Technology",
      date: "October 5, 2025",
      title:
        "Advanced Phacoemulsification Technology Introduced",
      description:
        "Latest equipment ensures faster recovery and better surgical outcomes.",
      image: girjesh,
    },
  ];

  const newsItems = [
    {
      id: 1,
      category: "Health Camp",
      date: "September 28, 2025",
      title: "Free Eye Check-up Camp at Ram Ganga Vihar",
      description:
        "Community eye health camp providing free comprehensive eye examinations.",
      image: news1,
    },
    {
      id: 2,
      category: "Surgery",
      date: "September 25, 2025",
      title:
        "Successful Complex Vitreoretinal Surgery Restores Vision",
      description:
        "Specialized team performs complex diabetic retinopathy surgery.",
      image: news2,
    },
    {
      id: 3,
      category: "Awareness",
      date: "September 20, 2025",
      title:
        "Pediatric Eye Care Awareness Program in Schools",
      description:
        "Awareness program to promote early detection of eye problems.",
      image: news3,
    },
  ];

  return (
    <div className="bg-white">

      {/* 🔴 HEADER */}
      <div className="bg-white border-b border-gray-200 py-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
          News & <span className="text-rose-800">Events</span>
        </h1>
        <div className="text-sm text-gray-500">
          Home / <span className="text-rose-800">News</span>
        </div>
      </div>

      {/* 🔵 FEATURED */}
      <div className="max-w-7xl mx-auto px-4 py-10">

        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
          Featured <span className="text-rose-800">News</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {trendingnewsItems.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 hover:border-rose-800 transition"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4">

                <div className="flex justify-between text-xs mb-2">
                  <span className="text-rose-800 font-medium">
                    {item.category}
                  </span>
                  <span className="text-gray-500">{item.date}</span>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-600 line-clamp-2">
                  {item.description}
                </p>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔵 LATEST NEWS */}
      <div className="max-w-7xl mx-auto px-4 pb-10">

        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
          Latest <span className="text-rose-800">Updates</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {newsItems.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 hover:border-rose-800 transition"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-3">

                <div className="flex justify-between text-[11px] mb-2">
                  <span className="text-rose-800 font-medium">
                    {item.category}
                  </span>
                  <span className="text-gray-500">{item.date}</span>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-600 line-clamp-2">
                  {item.description}
                </p>

              </div>
            </div>
          ))}
        </div>
      </div>

      <Banner />
    </div>
  );
};

export default NewsEventsSection;
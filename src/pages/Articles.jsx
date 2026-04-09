import React from 'react'

const Articles = () => {

    const articles = [
        {
            id: 1,
            image: "https://i.pinimg.com/1200x/e2/96/0f/e2960f8fb16fe4e1ccbda0294e71182d.jpg",
            title: "4 Vision therapy exercises you can do at home to improve your eyesight.",
            bgColor: "bg-yellow-50"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            title: "How to pick the right sunglasses for you?",
            bgColor: "bg-blue-50"
        },
        {
            id: 3,
            image: "https://i.pinimg.com/1200x/55/3e/d9/553ed98d61e0a922641e44cee59f6918.jpg",
            title: "Computer Vision Syndrome: Symptoms & Remedies",
            bgColor: "bg-gray-50"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            title: "Early Signs of Cataracts: What You Need to Know",
            bgColor: "bg-purple-50"
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            title: "Glaucoma Prevention: Protecting Your Vision",
            bgColor: "bg-green-50"
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            title: "Diabetic Retinopathy: Managing Eye Health with Diabetes",
            bgColor: "bg-red-50"
        },
    ];


    return (
        <>
            <div>
                <div className='bg-gradient-to-r from-gray-900 to-blue-900 opacity-90 h-80 flex justify-center items-center mb-8'>
                    <div className='uppercase flex justify-center items-center flex-col text-white'>
                        <h1 className=' text-4xl lg:text-6xl md:text-5xl font-bold  mb-8'> articles</h1>
                        <div className='flex justify-center items-center gap-3 font-medium'>
                            <p> home</p>
                            <span>/</span>
                            <p>articles</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-12 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    {/* Section Title */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-4xl font-medium lg:text-5xl text-gray-800 mb-4 uppercase">
                            Latest <span className='text-[rgba(230,0,120,1)] font-medium lg:text-5xl'>Articles</span>
                        </h2>
                    </div>

                    {/* Articles Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article) => (
                            <div
                                key={article.id}
                                className={`${article.bgColor} rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer`}
                            >
                                {/* Article Image */}
                                <div className="h-64 overflow-hidden">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                {/* Article Content */}
                                <div className="p-8">
                                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                                        {article.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Articles
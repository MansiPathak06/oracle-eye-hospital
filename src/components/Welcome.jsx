import React from 'react'
import { Star, Users, Heart, Award } from 'lucide-react'

const Welcome = () => {
    return (
        <div><div className="bg-gradient-to-br from-blue-50 to-white">
            {/* Header Section */}
            <div className="container mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <h1 className=" md:text-4xl text-2xl lg:text-5xl font-medium text-gray-800 mb-2 tracking-wide">
                        WELCOME TO ORACLE EYE
                    </h1>
                    <h1 className="md:text-4xl text-2xl lg:text-5xl font-medium text-[rgba(230,0,120,1)] mb-8 tracking-wide">
                       HOSPITAL & INSTITUTRE
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus impedit nam quo, aliquid vel fugit consectetur ipsum amet tenetur neque quaerat incidunt accusantium commodi! Nemo ducimus cumque praesentium repellat delectus totam, omnis enim expedita minima incidunt facilis illum sapiente blanditiis voluptate sequi, dolorem aut earum repudiandae eum voluptatibus! Obcaecati, suscipit?Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci obcaecati error quae molestiae officiis sed reiciendis iste commodi magnam Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus ipsa non asperiores consectetur quas magni aspernatur provident, vel id illum ut enim dignissimos in doloremque fugit! Reprehenderit ab, iste earum magni, omnis dolores quod rem voluptatum maiores, vero culpa deleniti recusandae atque necessitatibus minus aperiam fuga est sapiente velit dolore.
                    </p>
                </div>

                {/* Statistics Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* 35 Years */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Star className="w-8 h-8 text-blue-500" />
                        </div>
                        <h3 className="text-4xl font-medium text-gray-800 mb-2">35 years</h3>
                        <p className="text-[rgba(230,0,120,1)] text-lg mb-4">of dedicated service</p>
                        
                    </div>

                    {/* 500+ Staff */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users className="w-8 h-8 text-blue-500" />
                        </div>
                        <h3 className="text-4xl font-medium text-gray-800 mb-1">500+</h3>
                        <p className="text-[rgba(230,0,120,1)] text-lg mb-4 ">qualified staffs</p>
                      
                    </div>

                    {/* 8 Million+ Patients */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart className="w-8 h-8 text-blue-500" />
                        </div>
                        <h3 className="text-4xl font-medium text-gray-800 mb-2">8 Million+</h3>
                        <p className="text-[rgba(230,0,120,1)] text-lg mb-4">satisfied patients</p>
                        
                    </div>

                    {/* 100+ Awards */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Award className="w-8 h-8 text-blue-500" />
                        </div>
                        <h3 className="text-4xl font-medium text-gray-800 mb-2">100+</h3>
                        <p className="text-[rgba(230,0,120,1)] text-lg mb-4">Awards & Recognition</p>
                      
                    </div>
                </div>
            </div>
        </div></div>
    );
};

export default Welcome;
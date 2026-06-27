import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Elevate Your Local Business with <span className="text-blue-600">AI-Powered</span> Web Design
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          We build modern, responsive, and high-converting websites for small businesses using the latest AI technologies.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
            Free Consultation <ArrowRight size={20} />
          </a>
          <a href="#portfolio" className="bg-white text-gray-900 px-8 py-3 rounded-md font-semibold border border-gray-200 hover:border-blue-600 transition">
            View Our Work
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;

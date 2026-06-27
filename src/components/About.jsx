import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About ModernWeb AI</h2>
            <p className="text-lg text-gray-600 mb-4">
              ModernWeb AI was founded on the belief that high-quality, professional websites shouldn't be out of reach for local businesses.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              By combining human creativity with the efficiency of AI, we deliver stunning websites faster and more affordably than traditional agencies. Our mission is to bridge the digital gap for small businesses in our community.
            </p>
            <div className="flex gap-8 border-t border-gray-100 pt-8">
              <div>
                <p className="text-3xl font-bold text-blue-600">100%</p>
                <p className="text-gray-600">Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">24h</p>
                <p className="text-gray-600">Response</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">AI</p>
                <p className="text-gray-600">Optimized</p>
              </div>
            </div>
          </div>
          <div className="bg-blue-600 rounded-2xl h-96 flex items-center justify-center text-white text-2xl font-bold text-center p-8 shadow-xl">
            "We make the web work for you, so you can work on your business."
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

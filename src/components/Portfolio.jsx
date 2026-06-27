import React from 'react';

const projects = [
  { title: 'The Local Bistro', category: 'Restaurant', image: '/portfolio/bistro.png' },
  { title: 'Green Garden Trades', category: 'Services', image: '/portfolio/trades.png' },
  { title: 'Urban Boutique', category: 'Retail', image: '/portfolio/boutique.png' },
  { title: 'Tech Solutions Inc', category: 'Corporate', image: '/portfolio/corporate.png' }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Recent Work</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See how we've helped other local businesses transform their online presence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
              <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition duration-300" />
              <div className="p-6">
                <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">{project.category}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-2">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
